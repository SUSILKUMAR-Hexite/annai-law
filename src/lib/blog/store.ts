/**
 * Blog data access. Two implementations behind one interface:
 *  - "postgres": Prisma, used when DATABASE_URL is a postgres:// URL.
 *  - "memory":   in-process store for local development without a database
 *                (and for tests). Data is lost when the server restarts.
 */
import type { BlogPost, Category } from "./core.ts";
import { norm } from "./core.ts";

export type PostQuery = {
  published?: boolean;
  category?: string; // category name, case-insensitive
  tag?: string;
  search?: string;
  featured?: boolean;
  orderBy?: "publishedAt" | "updatedAt";
  skip?: number;
  take?: number;
};

export type PostData = Partial<Omit<BlogPost, "id" | "createdAt" | "updatedAt" | "views">>;
export type LeadRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  interest: string | null;
  source: string;
  blogSlug: string | null;
  note: string | null;
  createdAt: Date;
};
export type MediaRow = { id: string; fileName: string; mimeType: string; size: number; data: Uint8Array; createdAt: Date };
export type CategoryCount = { name: string; total: number; published: number };

export interface BlogStore {
  kind: "postgres" | "memory";
  listPosts(q: PostQuery): Promise<{ items: BlogPost[]; total: number }>;
  getPostById(id: string): Promise<BlogPost | null>;
  getPostBySlug(slug: string): Promise<BlogPost | null>;
  slugTaken(slug: string, exceptId?: string): Promise<boolean>;
  createPost(data: PostData & { title: string; slug: string; content: string }): Promise<BlogPost>;
  updatePost(id: string, data: PostData): Promise<BlogPost | null>;
  deletePost(id: string): Promise<boolean>;
  incrementViews(id: string): Promise<void>;
  categoryCounts(): Promise<CategoryCount[]>;
  renameCategory(from: string, to: string): Promise<number>;
  stats(): Promise<{ total: number; published: number; drafts: number; totalViews: number }>;
  getConfig<T>(key: string): Promise<T | null>;
  setConfig(key: string, value: unknown): Promise<void>;
  createLead(l: Omit<LeadRow, "id" | "createdAt">): Promise<LeadRow>;
  listLeads(take: number): Promise<LeadRow[]>;
  saveMedia(m: Omit<MediaRow, "id" | "createdAt">): Promise<string>;
  getMedia(id: string): Promise<MediaRow | null>;
}

export const usesPostgres = () =>
  process.env.BLOG_STORE !== "memory" && /^postgres(ql)?:\/\//i.test(process.env.DATABASE_URL || "");

// ─── Memory ───────────────────────────────────────────────────────────────

type Mem = {
  posts: BlogPost[];
  config: Map<string, unknown>;
  leads: LeadRow[];
  media: Map<string, MediaRow>;
  seeded: boolean;
};

const g = globalThis as unknown as { __annaiBlogMem?: Mem };
export function memState(): Mem {
  if (!g.__annaiBlogMem) g.__annaiBlogMem = { posts: [], config: new Map(), leads: [], media: new Map(), seeded: false };
  return g.__annaiBlogMem;
}
export function resetMemory() {
  g.__annaiBlogMem = undefined;
}

const clone = <T>(v: T): T => structuredClone(v);

function matches(p: BlogPost, q: PostQuery): boolean {
  if (q.published !== undefined && p.isPublished !== q.published) return false;
  if (q.featured !== undefined && p.isFeatured !== q.featured) return false;
  if (q.category && norm(p.category) !== norm(q.category)) return false;
  if (q.tag && !p.tags.some((t) => norm(t) === norm(q.tag))) return false;
  if (q.search) {
    const s = norm(q.search);
    const hay = [p.title, p.excerpt, p.metaDescription].map(norm);
    if (!hay.some((h) => h.includes(s)) && !p.tags.some((t) => norm(t) === s)) return false;
  }
  return true;
}

function memoryStore(): BlogStore {
  const m = memState();
  return {
    kind: "memory",
    async listPosts(q) {
      const key = q.orderBy || "publishedAt";
      const all = m.posts.filter((p) => matches(p, q)).sort((a, b) => b[key].getTime() - a[key].getTime());
      const skip = q.skip || 0;
      return { items: clone(all.slice(skip, q.take ? skip + q.take : undefined)), total: all.length };
    },
    async getPostById(id) {
      return clone(m.posts.find((p) => p.id === id) || null);
    },
    async getPostBySlug(slug) {
      return clone(m.posts.find((p) => p.slug === slug) || null);
    },
    async slugTaken(slug, exceptId) {
      return m.posts.some((p) => p.slug === slug && p.id !== exceptId);
    },
    async createPost(data) {
      const now = new Date();
      const post = {
        metaTitle: null,
        metaDescription: null,
        canonicalUrl: null,
        ogImage: null,
        category: "General",
        tags: [],
        authorName: "Annai College of Law",
        authorTitle: null,
        authorAvatar: null,
        authorUrl: null,
        coverImage: null,
        coverImageAlt: null,
        publishedAt: now,
        readTime: "~5 min read",
        wordCount: 0,
        isPublished: false,
        isFeatured: false,
        excerpt: null,
        faqs: null,
        comparisonTables: null,
        ctaTitle: null,
        ctaDescription: null,
        ctaButtonText: null,
        ctaButtonUrl: null,
        showSidebarForm: true,
        location: "Kumbakonam, Tamil Nadu",
        publisherName: "Annai College of Law",
        schemaType: "Article",
        ...data,
        id: globalThis.crypto.randomUUID(),
        createdAt: now,
        updatedAt: now,
        views: 0,
      } as BlogPost;
      m.posts.push(post);
      return clone(post);
    },
    async updatePost(id, data) {
      const p = m.posts.find((x) => x.id === id);
      if (!p) return null;
      Object.assign(p, data, { updatedAt: new Date() });
      return clone(p);
    },
    async deletePost(id) {
      const i = m.posts.findIndex((p) => p.id === id);
      if (i === -1) return false;
      m.posts.splice(i, 1);
      return true;
    },
    async incrementViews(id) {
      const p = m.posts.find((x) => x.id === id);
      if (p) p.views++; // does not touch updatedAt
    },
    async categoryCounts() {
      const map = new Map<string, CategoryCount>();
      for (const p of m.posts) {
        const k = norm(p.category);
        if (!k) continue;
        const c = map.get(k) || { name: p.category.trim(), total: 0, published: 0 };
        c.total++;
        if (p.isPublished) c.published++;
        map.set(k, c);
      }
      return [...map.values()];
    },
    async renameCategory(from, to) {
      let n = 0;
      for (const p of m.posts) if (norm(p.category) === norm(from)) (p.category = to), n++;
      return n;
    },
    async stats() {
      const published = m.posts.filter((p) => p.isPublished).length;
      return {
        total: m.posts.length,
        published,
        drafts: m.posts.length - published,
        totalViews: m.posts.reduce((s, p) => s + p.views, 0),
      };
    },
    async getConfig<T>(key: string) {
      return m.config.has(key) ? (clone(m.config.get(key)) as T) : null;
    },
    async setConfig(key, value) {
      m.config.set(key, clone(value));
    },
    async createLead(l) {
      const row = { ...l, id: globalThis.crypto.randomUUID(), createdAt: new Date() };
      m.leads.push(row);
      return clone(row);
    },
    async listLeads(take) {
      return clone([...m.leads].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, take));
    },
    async saveMedia(media) {
      const id = globalThis.crypto.randomUUID();
      m.media.set(id, { ...media, id, createdAt: new Date() });
      return id;
    },
    async getMedia(id) {
      return m.media.get(id) || null;
    },
  };
}

// ─── Postgres (Prisma) ────────────────────────────────────────────────────

/* eslint-disable @typescript-eslint/no-explicit-any */
async function prismaClient(): Promise<any> {
  const mod = await import("../prisma.ts");
  return mod.prisma;
}

const JSON_FIELDS = ["faqs", "comparisonTables"] as const;

async function toPrismaData(data: Record<string, unknown>) {
  const { Prisma } = await import("@prisma/client");
  const out: Record<string, unknown> = { ...data };
  for (const f of JSON_FIELDS) if (f in out && out[f] === null) out[f] = Prisma.DbNull;
  return out;
}

function pgWhere(q: PostQuery) {
  const where: any = {};
  if (q.published !== undefined) where.isPublished = q.published;
  if (q.featured !== undefined) where.isFeatured = q.featured;
  if (q.category) where.category = { equals: q.category.trim(), mode: "insensitive" };
  if (q.tag) where.tags = { has: q.tag.trim() };
  if (q.search) {
    const s = q.search.trim();
    where.OR = [
      { title: { contains: s, mode: "insensitive" } },
      { excerpt: { contains: s, mode: "insensitive" } },
      { metaDescription: { contains: s, mode: "insensitive" } },
      { tags: { has: s } },
    ];
  }
  return where;
}

function postgresStore(): BlogStore {
  return {
    kind: "postgres",
    async listPosts(q) {
      const db = await prismaClient();
      const where = pgWhere(q);
      const [items, total] = await Promise.all([
        db.blogPost.findMany({ where, orderBy: { [q.orderBy || "publishedAt"]: "desc" }, skip: q.skip, take: q.take }),
        db.blogPost.count({ where }),
      ]);
      return { items, total };
    },
    async getPostById(id) {
      return (await prismaClient()).blogPost.findUnique({ where: { id } });
    },
    async getPostBySlug(slug) {
      return (await prismaClient()).blogPost.findUnique({ where: { slug } });
    },
    async slugTaken(slug, exceptId) {
      const p = await (await prismaClient()).blogPost.findUnique({ where: { slug }, select: { id: true } });
      return !!p && p.id !== exceptId;
    },
    async createPost(data) {
      return (await prismaClient()).blogPost.create({ data: await toPrismaData(data) });
    },
    async updatePost(id, data) {
      const db = await prismaClient();
      try {
        return await db.blogPost.update({ where: { id }, data: await toPrismaData(data) });
      } catch (e: any) {
        if (e?.code === "P2025") return null;
        throw e;
      }
    },
    async deletePost(id) {
      const r = await (await prismaClient()).blogPost.deleteMany({ where: { id } });
      return r.count > 0;
    },
    async incrementViews(id) {
      const db = await prismaClient();
      // Raw SQL so Prisma's @updatedAt is not bumped on every visit.
      await db.$executeRaw`UPDATE "BlogPost" SET "views" = "views" + 1 WHERE "id" = ${id}`;
    },
    async categoryCounts() {
      const db = await prismaClient();
      const rows: { category: string; isPublished: boolean; _count: { _all: number } }[] = await db.blogPost.groupBy({
        by: ["category", "isPublished"],
        _count: { _all: true },
      });
      const map = new Map<string, CategoryCount>();
      for (const r of rows) {
        const k = norm(r.category);
        if (!k) continue;
        const c = map.get(k) || { name: r.category.trim(), total: 0, published: 0 };
        c.total += r._count._all;
        if (r.isPublished) c.published += r._count._all;
        map.set(k, c);
      }
      return [...map.values()];
    },
    async renameCategory(from, to) {
      const db = await prismaClient();
      return db.$executeRaw`UPDATE "BlogPost" SET "category" = ${to} WHERE lower(trim("category")) = lower(trim(${from}))`;
    },
    async stats() {
      const db = await prismaClient();
      const [total, published, views] = await Promise.all([
        db.blogPost.count(),
        db.blogPost.count({ where: { isPublished: true } }),
        db.blogPost.aggregate({ _sum: { views: true } }),
      ]);
      return { total, published, drafts: total - published, totalViews: views._sum.views || 0 };
    },
    async getConfig<T>(key: string) {
      const row = await (await prismaClient()).siteConfig.findUnique({ where: { key } });
      return (row?.value as T) ?? null;
    },
    async setConfig(key, value) {
      await (await prismaClient()).siteConfig.upsert({ where: { key }, update: { value }, create: { key, value } });
    },
    async createLead(l) {
      return (await prismaClient()).lead.create({ data: l });
    },
    async listLeads(take) {
      return (await prismaClient()).lead.findMany({ orderBy: { createdAt: "desc" }, take });
    },
    async saveMedia(media) {
      const row = await (await prismaClient()).media.create({ data: { ...media, data: Buffer.from(media.data) }, select: { id: true } });
      return row.id;
    },
    async getMedia(id) {
      return (await prismaClient()).media.findUnique({ where: { id } });
    },
  };
}

export function getStore(): BlogStore {
  return usesPostgres() ? postgresStore() : memoryStore();
}

/** Category list as stored in SiteConfig (without counts). */
export type StoredCategories = { items: Category[] };
