/**
 * Blog CMS business rules (categories, posts, enquiry form, leads, media).
 * Route handlers stay thin and call into here.
 */
import {
  articlePath,
  cleanCategoryInput,
  cleanEnquiryForm,
  cleanFaqs,
  cleanTables,
  DEFAULT_AUTHOR,
  DEFAULT_CATEGORY,
  DEFAULT_ENQUIRY_FORM,
  legacyToPost,
  mergeCategories,
  norm,
  parseTags,
  readStats,
  safeUrl,
  SCHEMA_TYPES,
  slugify,
  sortCategories,
  storableCategory,
  validateLead,
  type BlogPost,
  type Category,
  type CategoryWithCounts,
  type EnquiryForm,
} from "./core.ts";
import { getStore, memState, type BlogStore, type PostData, type PostQuery } from "./store.ts";

export class ServiceError extends Error {
  status: number;
  extra?: Record<string, unknown>;
  constructor(status: number, message: string, extra?: Record<string, unknown>) {
    super(message);
    this.status = status;
    this.extra = extra;
  }
}

const KEY_CATEGORIES = "blog_categories";
const KEY_FORM = "blog_enquiry_form";
const KEY_REDIRECTS = "blog_redirects";

/** Store, seeded with the site's existing articles when running without a database. */
export async function store(): Promise<BlogStore> {
  const s = getStore();
  if (s.kind === "memory" && process.env.BLOG_SEED !== "0") {
    const m = memState();
    if (!m.seeded) {
      m.seeded = true;
      try {
        const { DEFAULT_CMS_DATA } = await import("../../data/defaultCmsData.ts");
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await importLegacy(((DEFAULT_CMS_DATA as any).blogs || []) as Record<string, unknown>[], s);
      } catch (e) {
        console.error("Blog memory seed failed:", e);
      }
    }
  }
  return s;
}

// ─── Categories ───────────────────────────────────────────────────────────

async function storedCategories(s: BlogStore): Promise<Category[]> {
  const v = await s.getConfig<{ items?: Category[] }>(KEY_CATEGORIES);
  return Array.isArray(v?.items) ? v!.items : [];
}

async function writeCategories(s: BlogStore, items: Category[]) {
  await s.setConfig(KEY_CATEGORIES, { items: sortCategories(items).map(storableCategory) });
}

export async function syncCategories({ persist = true } = {}): Promise<CategoryWithCounts[]> {
  const s = await store();
  const [stored, counts] = await Promise.all([storedCategories(s), s.categoryCounts()]);
  const { items, added } = mergeCategories(stored, counts.map((c) => c.name));
  if (persist && added.length) await writeCategories(s, items);
  const byName = new Map(counts.map((c) => [norm(c.name), c]));
  return sortCategories(items).map((c) => ({
    ...c,
    postCount: byName.get(norm(c.name))?.total || 0,
    publishedCount: byName.get(norm(c.name))?.published || 0,
  }));
}

export async function publicCategories() {
  return (await syncCategories({ persist: false })).filter((c) => c.isActive && c.publishedCount > 0);
}

export async function categorySlugs(): Promise<Map<string, string>> {
  const list = await syncCategories({ persist: false });
  return new Map(list.map((c) => [norm(c.name), c.slug]));
}

export async function ensureCategory(name: string) {
  if (!norm(name)) return;
  const s = await store();
  const stored = await storedCategories(s);
  const { items, added } = mergeCategories(stored, [name]);
  if (added.length) await writeCategories(s, items);
}

export async function createCategory(input: Record<string, unknown>) {
  const s = await store();
  await syncCategories();
  const items = await storedCategories(s);
  const r = cleanCategoryInput(input, items);
  if ("error" in r) throw new ServiceError(400, r.error);
  await writeCategories(s, [...items, r.category]);
  return r.category;
}

export async function updateCategory(id: string, input: Record<string, unknown>) {
  const s = await store();
  await syncCategories();
  const items = await storedCategories(s);
  const existing = items.find((c) => c.id === id);
  if (!existing) throw new ServiceError(404, "Category not found");
  const r = cleanCategoryInput({ ...existing, ...input, slug: input.slug ?? existing.slug }, items, existing);
  if ("error" in r) throw new ServiceError(400, r.error);
  if (norm(existing.name) !== norm(r.category.name) || existing.name !== r.category.name) {
    await s.renameCategory(existing.name, r.category.name);
  }
  await writeCategories(s, items.map((c) => (c.id === id ? r.category : c)));
  return r.category;
}

export async function deleteCategory(id: string, moveTo?: string | null) {
  const s = await store();
  const list = await syncCategories();
  const cat = list.find((c) => c.id === id);
  if (!cat) throw new ServiceError(404, "Category not found");
  if (cat.postCount > 0) {
    const target = moveTo ? list.find((c) => c.id === moveTo && c.id !== id) : null;
    if (!target) {
      throw new ServiceError(409, `"${cat.name}" has ${cat.postCount} article(s). Choose a category to move them to first.`, {
        postCount: cat.postCount,
      });
    }
    await s.renameCategory(cat.name, target.name);
  }
  const items = (await storedCategories(s)).filter((c) => c.id !== id);
  await writeCategories(s, items);
  return { ok: true };
}

export async function reorderCategories(ids: unknown) {
  if (!Array.isArray(ids)) throw new ServiceError(400, "ids must be a list");
  const s = await store();
  const items = await storedCategories(s);
  const pos = new Map(ids.map((id, i) => [String(id), i + 1]));
  let tail = ids.length;
  const next = items.map((c) => ({ ...c, sortOrder: pos.get(c.id) ?? ++tail }));
  await writeCategories(s, next);
  return sortCategories(next);
}

// ─── Enquiry form ─────────────────────────────────────────────────────────

export async function readEnquiryForm(): Promise<EnquiryForm> {
  const s = await store();
  const v = await s.getConfig<unknown>(KEY_FORM);
  return v ? cleanEnquiryForm(v) : { ...DEFAULT_ENQUIRY_FORM, interestOptions: [...DEFAULT_ENQUIRY_FORM.interestOptions] };
}

export async function saveEnquiryForm(input: unknown): Promise<EnquiryForm> {
  const s = await store();
  const form = cleanEnquiryForm(input);
  await s.setConfig(KEY_FORM, form);
  return form;
}

// ─── Posts ────────────────────────────────────────────────────────────────

const LISTING_FIELDS = [
  "id", "title", "slug", "category", "tags", "authorName", "coverImage", "coverImageAlt", "publishedAt",
  "updatedAt", "readTime", "isPublished", "isFeatured", "excerpt", "metaDescription", "views",
] as const;

export type Listing = Pick<BlogPost, (typeof LISTING_FIELDS)[number]> & { path: string };

export function toListing(p: BlogPost, slugs: Map<string, string>): Listing {
  const out: Record<string, unknown> = {};
  for (const f of LISTING_FIELDS) out[f] = p[f];
  out.path = articlePath(p, slugs);
  return out as Listing;
}

const clampInt = (v: unknown, min: number, max: number, dflt: number) => {
  const n = parseInt(String(v ?? ""), 10);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : dflt;
};

export async function listPublic(params: URLSearchParams) {
  const s = await store();
  const page = clampInt(params.get("page"), 1, 100000, 1);
  const limit = clampInt(params.get("limit"), 1, 100, 20);
  const q: PostQuery = {
    published: true,
    category: params.get("category") || undefined,
    tag: params.get("tag") || undefined,
    search: params.get("search") || undefined,
    featured: params.get("featured") === "true" ? true : params.get("featured") === "false" ? false : undefined,
    skip: (page - 1) * limit,
    take: limit,
  };
  const [{ items, total }, slugs] = await Promise.all([s.listPosts(q), categorySlugs()]);
  return {
    data: items.map((p) => toListing(p, slugs)),
    pagination: { total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) },
  };
}

export async function listAdmin(params: URLSearchParams) {
  const s = await store();
  const status = params.get("status");
  const [{ items }, stats, slugs] = await Promise.all([
    s.listPosts({
      orderBy: "updatedAt",
      search: params.get("search") || undefined,
      category: params.get("category") || undefined,
      published: status === "published" ? true : status === "draft" ? false : undefined,
    }),
    s.stats(),
    categorySlugs(),
  ]);
  return { data: items.map((p) => toListing(p, slugs)), stats };
}

/** Public read of one post. Drafts only for admins. Counts a view for published, non-preview reads. */
export async function getPublicPost(slug: string, { isAdmin = false, countView = true } = {}) {
  const s = await store();
  const post = await s.getPostBySlug(slug);
  if (!post || (!post.isPublished && !isAdmin)) return null;
  const slugs = await categorySlugs();
  const preview = !post.isPublished;
  if (!preview && countView) {
    await s.incrementViews(post.id);
    post.views += 1;
  }
  const cats = await syncCategories({ persist: false });
  const cat = cats.find((c) => norm(c.name) === norm(post.category));
  return {
    data: post,
    path: articlePath(post, slugs),
    related: await relatedPosts(s, post, slugs),
    category: cat ? { name: cat.name, slug: cat.slug, isPublic: cat.isActive && cat.publishedCount > 0 } : null,
    preview,
  };
}

async function relatedPosts(s: BlogStore, post: BlogPost, slugs: Map<string, string>) {
  const out: BlogPost[] = [];
  if (norm(post.category)) {
    const same = await s.listPosts({ published: true, category: post.category, take: 5 });
    out.push(...same.items.filter((p) => p.id !== post.id));
  }
  if (out.length < 4) {
    const latest = await s.listPosts({ published: true, take: 10 });
    for (const p of latest.items) if (p.id !== post.id && !out.some((o) => o.id === p.id)) out.push(p);
  }
  return out.slice(0, 4).map((p) => toListing(p, slugs));
}

export async function publicCategoryPage(slug: string) {
  const s = await store();
  const cat = (await publicCategories()).find((c) => c.slug === slug);
  if (!cat) return null;
  const [{ items }, slugs] = await Promise.all([s.listPosts({ published: true, category: cat.name, take: 200 }), categorySlugs()]);
  return { category: cat, posts: items.map((p) => toListing(p, slugs)) };
}

const str = (v: unknown) => (v == null ? "" : String(v));
const optStr = (v: unknown, max: number) => {
  const t = str(v).trim().slice(0, max);
  return t || null;
};

/** Turn a request body into storable fields. Only keys present in the body are returned. */
function cleanPostInput(body: Record<string, unknown>): PostData & { customReadTime?: string } {
  const has = (k: string) => Object.prototype.hasOwnProperty.call(body, k);
  const d: Record<string, unknown> = {};
  if (has("title")) d.title = str(body.title).trim().slice(0, 200);
  const texts: [string, number][] = [
    ["metaTitle", 200], ["metaDescription", 400], ["excerpt", 600], ["authorTitle", 120], ["coverImageAlt", 200],
    ["ctaTitle", 160], ["ctaDescription", 600], ["ctaButtonText", 60], ["location", 120], ["publisherName", 120],
  ];
  for (const [k, max] of texts) if (has(k)) d[k] = optStr(body[k], max);
  for (const k of ["canonicalUrl", "ogImage", "coverImage", "authorAvatar", "authorUrl", "ctaButtonUrl"]) {
    if (has(k)) d[k] = safeUrl(body[k]) || null;
  }
  if (has("category")) d.category = str(body.category).trim().slice(0, 60) || DEFAULT_CATEGORY;
  if (has("authorName")) d.authorName = str(body.authorName).trim().slice(0, 120) || DEFAULT_AUTHOR;
  if (has("tags")) d.tags = parseTags(body.tags);
  if (has("content")) d.content = str(body.content).replace(/\r\n?/g, "\n").slice(0, 200000);
  if (has("faqs")) d.faqs = cleanFaqs(body.faqs);
  if (has("comparisonTables")) d.comparisonTables = cleanTables(body.comparisonTables);
  for (const k of ["isPublished", "isFeatured", "showSidebarForm"]) if (has(k)) d[k] = body[k] === true;
  if (has("schemaType")) {
    d.schemaType = (SCHEMA_TYPES as readonly string[]).includes(str(body.schemaType)) ? str(body.schemaType) : "Article";
  }
  if (has("publishedAt") && body.publishedAt) {
    const dt = new Date(str(body.publishedAt));
    if (Number.isNaN(dt.getTime())) throw new ServiceError(400, "Publish date is not a valid date");
    d.publishedAt = dt;
  }
  if (has("slug")) d.slug = str(body.slug).trim();
  const custom = optStr(body.customReadTime, 40);
  return { ...(d as PostData), ...(custom ? { customReadTime: custom } : {}) };
}

async function freeSlug(s: BlogStore, wanted: string, exceptId?: string) {
  let slug = slugify(wanted, "article");
  if (!(await s.slugTaken(slug, exceptId))) return slug;
  for (let i = 0; i < 50; i++) {
    const cand = `${slug.slice(0, 75)}-${Math.floor(1000 + Math.random() * 9000)}`;
    if (!(await s.slugTaken(cand, exceptId))) return cand;
  }
  slug = `${slug.slice(0, 60)}-${Date.now()}`;
  return slug;
}

export async function getPostById(id: string) {
  const p = await (await store()).getPostById(id);
  if (!p) throw new ServiceError(404, "Article not found");
  return p;
}

export async function createPost(body: Record<string, unknown>) {
  const s = await store();
  const { customReadTime, ...d } = cleanPostInput(body || {});
  if (!d.title) throw new ServiceError(400, "Title is required");
  const content = d.content || "";
  const stats = readStats(content);
  const data = {
    ...d,
    title: d.title,
    content,
    slug: await freeSlug(s, d.slug || d.title),
    wordCount: stats.wordCount,
    readTime: customReadTime || stats.readTime,
    metaTitle: d.metaTitle || d.title,
    metaDescription: d.metaDescription || d.excerpt || null,
    ogImage: d.ogImage || d.coverImage || null,
    coverImageAlt: d.coverImageAlt || (d.coverImage ? d.title : null),
    isPublished: d.isPublished ?? false,
  };
  const post = await s.createPost(data);
  await ensureCategory(post.category);
  return post;
}

export async function updatePost(id: string, body: Record<string, unknown>) {
  const s = await store();
  const current = await s.getPostById(id);
  if (!current) throw new ServiceError(404, "Article not found");
  const { customReadTime, ...d } = cleanPostInput(body || {});
  if ("title" in d && !d.title) throw new ServiceError(400, "Title is required");
  if ("slug" in d) {
    const wanted = slugify(d.slug || d.title || current.title, "article");
    if (wanted === current.slug) delete d.slug;
    else if (await s.slugTaken(wanted, id)) throw new ServiceError(400, `The address "${wanted}" is already used by another article`);
    else d.slug = wanted;
  }
  const content = d.content ?? current.content;
  const stats = readStats(content);
  const post = await s.updatePost(id, {
    ...d,
    wordCount: stats.wordCount,
    readTime: customReadTime || stats.readTime,
  });
  if (!post) throw new ServiceError(404, "Article not found");
  await ensureCategory(post.category);
  return post;
}

export async function deletePost(id: string) {
  if (!(await (await store()).deletePost(id))) throw new ServiceError(404, "Article not found");
  return { ok: true };
}

export async function togglePublish(id: string) {
  const s = await store();
  const p = await s.getPostById(id);
  if (!p) throw new ServiceError(404, "Article not found");
  const updated = await s.updatePost(id, { isPublished: !p.isPublished });
  return { isPublished: !!updated?.isPublished };
}

// ─── Old addresses ────────────────────────────────────────────────────────

/** Where an old /blog/<x> address should go, or null. */
export async function resolveShortAddress(segment: string): Promise<string | null> {
  const s = await store();
  const slugs = await categorySlugs();
  const direct = await s.getPostBySlug(segment);
  if (direct) return articlePath(direct, slugs);
  const redirects = (await s.getConfig<Record<string, string>>(KEY_REDIRECTS)) || {};
  const target = redirects[segment];
  if (target) {
    const p = await s.getPostBySlug(target);
    if (p) return articlePath(p, slugs);
  }
  if ([...slugs.values()].includes(segment)) return `/blogs/${encodeURIComponent(segment)}`;
  return null;
}

/** Import the articles that lived in the old CMS JSON. Skips ones already imported. */
export async function importLegacy(blogs: Record<string, unknown>[], s?: BlogStore) {
  const st = s || (await store());
  const redirects = (await st.getConfig<Record<string, string>>(KEY_REDIRECTS)) || {};
  let imported = 0;
  let skipped = 0;
  for (const b of blogs) {
    const legacy = legacyToPost(b);
    const legacyId = legacy.legacyId as string | null;
    delete legacy.legacyId;
    if (legacyId && redirects[legacyId] && (await st.getPostBySlug(redirects[legacyId]))) {
      skipped++;
      continue;
    }
    const stats = readStats(legacy.content);
    const post = await st.createPost({
      ...legacy,
      title: legacy.title,
      content: legacy.content,
      slug: await freeSlug(st, legacy.slug),
      publishedAt: new Date(legacy.publishedAt),
      wordCount: stats.wordCount,
      readTime: stats.readTime,
      metaTitle: legacy.metaTitle || legacy.title,
      ogImage: legacy.coverImage || null,
    } as PostData & { title: string; slug: string; content: string });
    if (legacyId) redirects[legacyId] = post.slug;
    imported++;
  }
  await st.setConfig(KEY_REDIRECTS, redirects);
  const stored = await storedCategories(st);
  const counts = await st.categoryCounts();
  const { items, added } = mergeCategories(stored, counts.map((c) => c.name));
  if (added.length) await writeCategories(st, items);
  return { imported, skipped };
}

// ─── Leads ────────────────────────────────────────────────────────────────

export async function submitLead(body: Record<string, unknown>) {
  // Honeypot: bots fill every field. Pretend success, store nothing.
  if (str(body?.website).trim()) return { stored: false };
  const v = validateLead(body);
  if (!v.ok) throw new ServiceError(400, Object.values(v.errors)[0], { errors: v.errors });
  const s = await store();
  const lead = await s.createLead({
    name: v.lead.name,
    email: v.lead.email,
    phone: v.lead.phone,
    interest: v.lead.interest || null,
    source: "BLOG_SIDEBAR_FORM",
    blogSlug: v.lead.blogSlug || null,
    note: v.lead.blogSlug ? `Captured from blog post: ${v.lead.blogSlug}` : "Captured from blog",
  });
  const hook = process.env.BLOG_LEAD_WEBHOOK_URL;
  if (hook && /^https?:\/\//i.test(hook)) {
    void fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        interest: lead.interest,
        blogSlug: lead.blogSlug,
        source: "blog-sidebar-form",
      }),
      signal: AbortSignal.timeout(10000),
    }).catch((e) => console.error("Blog lead webhook failed:", e));
  }
  return { stored: true };
}

export async function listLeads(take = 1000) {
  return (await store()).listLeads(take);
}

// ─── Media ────────────────────────────────────────────────────────────────

export const MAX_UPLOAD = 10 * 1024 * 1024;

export function sniffImage(b: Uint8Array): string | null {
  if (b.length < 12) return null;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38) return "image/gif";
  const ascii = (i: number, n: number) => String.fromCharCode(...b.slice(i, i + n));
  if (ascii(0, 4) === "RIFF" && ascii(8, 4) === "WEBP") return "image/webp";
  return null;
}

export async function saveUpload(file: File) {
  if (!file || typeof file.arrayBuffer !== "function") throw new ServiceError(400, "No image was sent");
  if (file.size > MAX_UPLOAD) throw new ServiceError(400, "Image must be 10 MB or smaller");
  const bytes = new Uint8Array(await file.arrayBuffer());
  const mime = sniffImage(bytes);
  if (!mime) throw new ServiceError(400, "Only JPEG, PNG, WebP or GIF images can be uploaded");
  const fileName = str(file.name).replace(/[^\w.\- ]+/g, "").slice(0, 120) || "image";
  const id = await (await store()).saveMedia({ fileName, mimeType: mime, size: bytes.length, data: bytes });
  return { url: `/api/media/${id}`, fileName, size: bytes.length };
}

export async function getMedia(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  return (await store()).getMedia(id);
}

// ─── Sitemap ──────────────────────────────────────────────────────────────

export async function sitemapEntries() {
  const s = await store();
  const [{ items }, cats, slugs] = await Promise.all([
    s.listPosts({ published: true, take: 5000 }),
    publicCategories(),
    categorySlugs(),
  ]);
  return {
    categories: cats.map((c) => c.slug),
    posts: items.map((p) => ({ path: articlePath(p, slugs), lastModified: p.updatedAt || p.publishedAt })),
  };
}
