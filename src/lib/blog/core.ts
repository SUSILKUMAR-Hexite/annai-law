/**
 * Blog CMS: pure helpers (no I/O). Unit-tested in tests/blog-core.test.ts.
 * Keep this file free of path aliases and server-only imports so Node's test
 * runner can load it directly.
 */

export const BRAND = "Annai College of Law";
export const DEFAULT_AUTHOR = "Annai College of Law";
export const DEFAULT_LOCATION = "Kumbakonam, Tamil Nadu";
export const DEFAULT_CATEGORY = "General";
export const LOGO_URL = "/images/logo.png";
export const INTEREST_OPTIONS = ["B.A. LL.B. (5 Years)", "LL.B. (3 Years)", "General Enquiry"];
export const SCHEMA_TYPES = ["Article", "BlogPosting", "HowTo", "FAQPage"] as const;
export type SchemaType = (typeof SCHEMA_TYPES)[number];

export function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://annaicollegeoflaw.com").replace(/\/+$/, "");
}

// ─── Types ────────────────────────────────────────────────────────────────

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  imageAlt: string;
  sortOrder: number;
  isActive: boolean;
};

export type CategoryWithCounts = Category & { postCount: number; publishedCount: number };

export type EnquiryForm = {
  enabled: boolean;
  title: string;
  subtitle: string;
  buttonText: string;
  showInterest: boolean;
  interestLabel: string;
  interestOptions: string[];
  successTitle: string;
  successMessage: string;
};

export type Faq = { question: string; answer: string };
export type ComparisonTable = { title: string; headers: string[]; rows: string[][] };

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  metaTitle: string | null;
  metaDescription: string | null;
  canonicalUrl: string | null;
  ogImage: string | null;
  category: string;
  tags: string[];
  authorName: string;
  authorTitle: string | null;
  authorAvatar: string | null;
  authorUrl: string | null;
  coverImage: string | null;
  coverImageAlt: string | null;
  publishedAt: Date;
  updatedAt: Date;
  createdAt: Date;
  readTime: string;
  wordCount: number;
  isPublished: boolean;
  isFeatured: boolean;
  excerpt: string | null;
  content: string;
  faqs: Faq[] | null;
  comparisonTables: ComparisonTable[] | null;
  ctaTitle: string | null;
  ctaDescription: string | null;
  ctaButtonText: string | null;
  ctaButtonUrl: string | null;
  showSidebarForm: boolean;
  location: string | null;
  publisherName: string | null;
  schemaType: string;
  views: number;
};

// ─── Small utilities ──────────────────────────────────────────────────────

export const norm = (s: unknown) => String(s ?? "").trim().toLowerCase();
const str = (v: unknown) => (typeof v === "string" ? v : v == null ? "" : String(v));
const cap = (v: unknown, max: number) => str(v).trim().slice(0, max);

export function newId(): string {
  return globalThis.crypto.randomUUID();
}

/** Only http(s) URLs or same-site paths ("/x", not "//x"). Everything else → "". */
export function safeUrl(v: unknown): string {
  const s = str(v).trim();
  return /^(https?:\/\/|\/(?!\/))/i.test(s) ? s : "";
}

// ─── Slugs ────────────────────────────────────────────────────────────────

export function slugify(text: unknown, fallback = "category"): string {
  const s = str(text)
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
  return s || fallback;
}

export function uniqueSlug(base: string, items: { id: string; slug: string }[], exceptId?: string): string {
  const taken = new Set(items.filter((i) => i.id !== exceptId).map((i) => i.slug));
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(`${base}-${n}`)) n++;
  return `${base}-${n}`;
}

// ─── Categories ───────────────────────────────────────────────────────────

export function sortCategories<T extends Category>(items: T[]): T[] {
  return [...items].sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name));
}

/** Append any post category names missing from the stored list. */
export function mergeCategories(stored: Category[], postCategoryNames: string[]): { items: Category[]; added: Category[] } {
  const items = stored.map((c) => ({ ...c }));
  const added: Category[] = [];
  const known = new Set(items.map((c) => norm(c.name)));
  let next = items.reduce((m, c) => Math.max(m, Number(c.sortOrder) || 0), 0);
  for (const raw of postCategoryNames) {
    const name = str(raw).trim();
    if (!name || known.has(norm(name))) continue;
    known.add(norm(name));
    const cat: Category = {
      id: newId(),
      name,
      slug: uniqueSlug(slugify(name), items),
      description: "",
      image: "",
      imageAlt: "",
      sortOrder: ++next,
      isActive: true,
    };
    items.push(cat);
    added.push(cat);
  }
  return { items, added };
}

export function cleanCategoryInput(
  input: Record<string, unknown>,
  items: Category[],
  existing?: Category
): { category: Category } | { error: string } {
  const name = str(input?.name).trim();
  if (!name) return { error: "Category name is required" };
  if (name.length > 60) return { error: "Category name must be 60 characters or fewer" };

  const others = items.filter((i) => i.id !== existing?.id);
  const dup = others.find((i) => norm(i.name) === norm(name));
  if (dup) return { error: `A category named "${dup.name}" already exists` };

  const typed = str(input?.slug).trim();
  let slug: string;
  if (typed) {
    slug = slugify(typed);
    if (others.some((o) => o.slug === slug)) return { error: `The address /blogs/${slug} is already used by another category` };
  } else {
    slug = existing?.slug || uniqueSlug(slugify(name), others);
  }

  const maxOrder = items.reduce((m, c) => Math.max(m, Number(c.sortOrder) || 0), 0);
  return {
    category: {
      id: existing?.id || newId(),
      name,
      slug,
      description: cap(input?.description, 240),
      image: safeUrl(input?.image),
      imageAlt: cap(input?.imageAlt, 160),
      sortOrder:
        typeof input?.sortOrder === "number" && Number.isFinite(input.sortOrder)
          ? (input.sortOrder as number)
          : existing?.sortOrder ?? maxOrder + 1,
      isActive: typeof input?.isActive === "boolean" ? (input.isActive as boolean) : existing?.isActive ?? true,
    },
  };
}

/** Strip computed fields before storing. */
export function storableCategory(c: Category): Category {
  const { id, name, slug, description, image, imageAlt, sortOrder, isActive } = c;
  return { id, name, slug, description, image, imageAlt, sortOrder, isActive };
}

// ─── Enquiry form ─────────────────────────────────────────────────────────

export const DEFAULT_ENQUIRY_FORM: EnquiryForm = {
  enabled: true,
  title: "Enquire Now",
  subtitle: "Tell us what you need and our admissions team will call you back.",
  buttonText: "Send Enquiry",
  showInterest: true,
  interestLabel: "Interested in",
  interestOptions: INTEREST_OPTIONS,
  successTitle: "Thank you!",
  successMessage: "We have your enquiry. Our team will reach out to you shortly.",
};

export function cleanEnquiryForm(input: unknown): EnquiryForm {
  const i = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const d = DEFAULT_ENQUIRY_FORM;
  const text = (k: keyof EnquiryForm, max: number, allowEmpty = false) => {
    const v = cap(i[k], max);
    if (v) return v;
    if (allowEmpty && typeof i[k] === "string") return "";
    return d[k] as string;
  };

  const seen = new Set<string>();
  const options: string[] = [];
  const rawOptions = Array.isArray(i.interestOptions) ? i.interestOptions : d.interestOptions;
  for (const o of rawOptions) {
    const v = cap(o, 80);
    if (!v || seen.has(norm(v))) continue;
    seen.add(norm(v));
    options.push(v);
    if (options.length >= 30) break;
  }

  return {
    enabled: typeof i.enabled === "boolean" ? i.enabled : d.enabled,
    title: text("title", 60),
    subtitle: text("subtitle", 200, true),
    buttonText: text("buttonText", 40),
    showInterest: options.length > 0 && (typeof i.showInterest === "boolean" ? i.showInterest : d.showInterest),
    interestLabel: text("interestLabel", 60),
    interestOptions: options,
    successTitle: text("successTitle", 60),
    successMessage: text("successMessage", 300),
  };
}

// ─── Paths ────────────────────────────────────────────────────────────────

export function articlePath(post: { slug: string; category?: string | null }, slugsMap: Map<string, string>): string {
  const enc = encodeURIComponent;
  const cat = str(post.category).trim();
  if (!cat) return `/blog/${enc(post.slug)}`;
  const cs = slugsMap.get(norm(cat)) || slugify(cat);
  return `/blog/${enc(cs)}/${enc(post.slug)}`;
}

// ─── Post content helpers ─────────────────────────────────────────────────

export function readStats(content: unknown): { wordCount: number; readTime: string } {
  const text = str(content)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`|~-]+/g, " ");
  const wordCount = text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  const minutes = Math.max(1, Math.round(wordCount / 200));
  return { wordCount, readTime: `~${minutes} min read` };
}

export function parseTags(v: unknown): string[] {
  const list = Array.isArray(v) ? v : str(v).split(",");
  const seen = new Set<string>();
  const out: string[] = [];
  for (const t of list) {
    const tag = cap(t, 50);
    if (!tag || seen.has(norm(tag))) continue;
    seen.add(norm(tag));
    out.push(tag);
    if (out.length >= 30) break;
  }
  return out;
}

export function cleanFaqs(v: unknown): Faq[] | null {
  if (!Array.isArray(v)) return null;
  const out = v
    .map((f) => ({ question: cap(f?.question, 300), answer: cap(f?.answer, 5000) }))
    .filter((f) => f.question && f.answer)
    .slice(0, 50);
  return out.length ? out : null;
}

export function cleanTables(v: unknown): ComparisonTable[] | null {
  if (!Array.isArray(v)) return null;
  const out: ComparisonTable[] = [];
  for (const t of v) {
    const headers = Array.isArray(t?.headers) ? t.headers.map((h: unknown) => cap(h, 120)).slice(0, 12) : [];
    const rows = Array.isArray(t?.rows)
      ? t.rows
          .filter((r: unknown) => Array.isArray(r))
          .map((r: unknown[]) => r.map((c) => cap(c, 500)).slice(0, 12))
          .filter((r: string[]) => r.some(Boolean))
          .slice(0, 100)
      : [];
    if (!headers.length && !rows.length) continue;
    out.push({ title: cap(t?.title, 160), headers, rows });
  }
  return out.length ? out : null;
}

// ─── Leads ────────────────────────────────────────────────────────────────

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type LeadInput = { name: string; email: string; phone: string; interest: string; blogSlug: string };

export function validateLead(body: unknown): { ok: true; lead: LeadInput } | { ok: false; errors: Record<string, string> } {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const name = cap(b.name, 100);
  const email = cap(b.email, 160).toLowerCase();
  const digits = str(b.phone).replace(/\D/g, "");
  if (!name) errors.name = "Please enter your name";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address";
  if (digits.length < 10 || digits.length > 13) errors.phone = "Please enter a valid phone number";
  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    lead: { name, email, phone: `+91 ${digits}`, interest: cap(b.courseOfInterest, 100), blogSlug: cap(b.blogSlug, 200) },
  };
}

// ─── Legacy (pre-CMS) blog posts ─────────────────────────────────────────

type LegacyBlock = { type?: string; text?: string; content?: string; src?: string; caption?: string; headers?: string[]; rows?: string[][] };

const monthDate = (s: unknown): Date | null => {
  const m = str(s).match(/([A-Za-z]+)\s+(\d{4})/);
  if (!m) return null;
  const d = new Date(`${m[1]} 1, ${m[2]} 10:00:00`);
  return Number.isNaN(d.getTime()) ? null : d;
};

const pipeRow = (cells: unknown[]) => `| ${cells.map((c) => str(c).replace(/\|/g, "\\|")).join(" | ")} |`;

/** Convert a post from the old CMS "blogs" section into BlogPost input. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function legacyToPost(b: Record<string, any>): Record<string, any> {
  const parts: string[] = [];
  let body = str(b.content).replace(/\r\n?/g, "\n").trim();
  // Old posts used ### for their main sections; promote them when no ## exists.
  if (!/^##\s/m.test(body)) body = body.replace(/^###\s+/gm, "## ");

  const firstHeading = body.search(/^##\s/m);
  const intro = firstHeading === -1 ? body : body.slice(0, firstHeading).trim();
  const rest = firstHeading === -1 ? "" : body.slice(firstHeading).trim();

  if (intro) parts.push(intro);
  if (str(b.quickAnswer).trim()) parts.push(`## Quick Answer\n\n${str(b.quickAnswer).trim()}`);
  if (rest) parts.push(rest);

  if (Array.isArray(b.blocks)) {
    for (const blk of b.blocks as LegacyBlock[]) {
      const text = str(blk.text ?? blk.content).trim();
      if (blk.type === "heading" && text) parts.push(`## ${text}`);
      else if (blk.type === "paragraph" && text) parts.push(text);
      else if (blk.type === "callout" && text) parts.push(text.split("\n").map((l) => `> ${l}`).join("\n"));
      else if (blk.type === "image" && safeUrl(blk.src)) parts.push(`![${str(blk.caption) || "Image"}](${blk.src})`);
      else if (blk.type === "table" && Array.isArray(blk.headers)) {
        parts.push([pipeRow(blk.headers), pipeRow(blk.headers.map(() => "---")), ...(blk.rows || []).map(pipeRow)].join("\n"));
      }
    }
  }

  const content = parts.join("\n\n");
  const table = b.tableData && Array.isArray(b.tableData.headers) ? b.tableData : null;
  const publishedAt = monthDate(b.date) || new Date();
  return {
    title: str(b.title).trim() || "Untitled article",
    slug: slugify(b.slug || b.title, "article"),
    category: str(b.category).trim() || DEFAULT_CATEGORY,
    excerpt: str(b.excerpt).trim() || null,
    content,
    coverImage: safeUrl(b.image) || null,
    coverImageAlt: str(b.title).trim() || null,
    authorName: str(b.author).trim() || DEFAULT_AUTHOR,
    authorTitle: str(b.authorRole).trim() || null,
    metaTitle: str(b.metaTitle).trim() || null,
    metaDescription: str(b.metaDescription).trim() || str(b.excerpt).trim() || null,
    tags: parseTags(b.keywords || b.tags || []),
    comparisonTables: table ? [{ title: str(b.tableTitle) || "At a glance", headers: table.headers, rows: table.rows || [] }] : null,
    publishedAt: publishedAt.toISOString(),
    isPublished: true,
    legacyId: str(b.id) || null,
  };
}
