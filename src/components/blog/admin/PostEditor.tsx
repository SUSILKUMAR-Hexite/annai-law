"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ChevronDown, Eye, Loader2, Plus, Save, Send, Trash2, X } from "lucide-react";
import { adminFetch } from "@/lib/blog/adminClient";
import { readStats, SCHEMA_TYPES, slugify, type CategoryWithCounts, type ComparisonTable, type Faq } from "@/lib/blog/core";
import ImagePicker from "./ImagePicker";
import { Button, Field, Switch, inputCls, useToast } from "./ui";

type Post = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  coverImage: string;
  coverImageAlt: string;
  content: string;
  tags: string[];
  publishedAt: string; // yyyy-MM-ddTHH:mm local
  isFeatured: boolean;
  isPublished: boolean;
  authorName: string;
  authorTitle: string;
  authorAvatar: string;
  authorUrl: string;
  location: string;
  publisherName: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  ogImage: string;
  schemaType: string;
  faqs: Faq[];
  comparisonTables: ComparisonTable[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
  ctaButtonUrl: string;
  showSidebarForm: boolean;
};

const localInput = (d: Date) => {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
};

const EMPTY: Post = {
  title: "",
  slug: "",
  category: "General",
  excerpt: "",
  coverImage: "",
  coverImageAlt: "",
  content: "",
  tags: [],
  publishedAt: localInput(new Date()),
  isFeatured: false,
  isPublished: false,
  authorName: "Annai College of Law",
  authorTitle: "",
  authorAvatar: "",
  authorUrl: "",
  location: "Kumbakonam, Tamil Nadu",
  publisherName: "Annai College of Law",
  metaTitle: "",
  metaDescription: "",
  canonicalUrl: "",
  ogImage: "",
  schemaType: "Article",
  faqs: [],
  comparisonTables: [],
  ctaTitle: "",
  ctaDescription: "",
  ctaButtonText: "",
  ctaButtonUrl: "",
  showSidebarForm: true,
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function fromServer(d: any): Post {
  const s = (v: unknown) => (v == null ? "" : String(v));
  return {
    ...EMPTY,
    ...Object.fromEntries(Object.keys(EMPTY).map((k) => [k, typeof EMPTY[k as keyof Post] === "string" ? s(d[k]) : d[k] ?? EMPTY[k as keyof Post]])),
    publishedAt: d.publishedAt ? localInput(new Date(d.publishedAt)) : EMPTY.publishedAt,
    tags: Array.isArray(d.tags) ? d.tags : [],
    faqs: Array.isArray(d.faqs) ? d.faqs : [],
    comparisonTables: Array.isArray(d.comparisonTables) ? d.comparisonTables : [],
  } as Post;
}

const SCHEMA_HELP: Record<string, string> = {
  Article: "A standard guide or news-style article. The safe choice for most posts.",
  BlogPosting: "The same as Article, labelled as a blog post.",
  HowTo: "A step-by-step guide. Each ## section becomes one step, in order. Use only when the sections really are steps.",
  FAQPage: "A page that is mainly questions and answers. It must have FAQs.",
};

const CHEATSHEET = [
  ["Text before the first ##", "Intro"],
  ["## Heading", "Section (listed in “In this guide”)"],
  ["### / ####", "Sub-headings"],
  ["## Quick Answer", "Highlighted summary box"],
  ["## FAQs + ### Question?", "FAQ accordion"],
  ["- item / 1. item", "Bullet / numbered list"],
  ["> text", "Callout"],
  ["---", "Divider"],
  ["![caption](url)", "Image with caption"],
  ["| a | b | + |---|---|", "Table"],
  ["**bold** *italic* `code` [text](url)", "Inline formatting"],
];

function Section({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className="bg-white border border-[#E5E0D8] rounded-xl">
      <button type="button" onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 py-3.5 font-bold text-left">
        {title}
        <ChevronDown className={`w-5 h-5 text-[#C5A059] transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-5 pb-5 space-y-4 border-t border-[#F1EEE6] pt-4">{children}</div>}
    </section>
  );
}

export default function PostEditor({ id }: { id?: string }) {
  const router = useRouter();
  const toast = useToast();
  const [post, setPost] = useState<Post | null>(id ? null : { ...EMPTY });
  const [saved, setSaved] = useState<string>(id ? "" : JSON.stringify(EMPTY));
  const [postId, setPostId] = useState(id);
  const [slugTouched, setSlugTouched] = useState(!!id);
  const [cats, setCats] = useState<CategoryWithCounts[]>([]);
  const [customChoice, setCustomCat] = useState<boolean | null>(null);
  const [saving, setSaving] = useState<"" | "draft" | "publish">("");
  const [tagInput, setTagInput] = useState("");
  const [serverPath, setServerPath] = useState("");
  const contentRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    adminFetch<{ categories: CategoryWithCounts[] }>("/api/admin/blog-categories")
      .then((r) => setCats(r.categories))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!id) return;
    adminFetch<{ data: unknown }>(`/api/admin/blogs/${id}`)
      .then((r) => {
        const p = fromServer(r.data);
        setPost(p);
        setSaved(JSON.stringify(p));
      })
      .catch((e) => toast("error", e.message));
  }, [id, toast]);


  const dirty = !!post && JSON.stringify(post) !== saved;
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  // A category not in the list (typed earlier) shows the "Custom…" box unless the user picked from the list.
  const customCat =
    customChoice ??
    (!!post?.category && cats.length > 0 && !cats.some((c) => c.name.toLowerCase() === post.category.trim().toLowerCase()));

  const stats = useMemo(() => readStats(post?.content || ""), [post?.content]);

  const set = useCallback(<K extends keyof Post>(k: K, v: Post[K]) => setPost((p) => (p ? { ...p, [k]: v } : p)), []);

  if (!post)
    return (
      <div className="py-24 text-center">
        <Loader2 className="w-6 h-6 animate-spin inline text-[#64748B]" />
      </div>
    );

  const catSlug = cats.find((c) => c.name.toLowerCase() === post.category.trim().toLowerCase())?.slug || slugify(post.category || "general");
  const previewPath = serverPath || `/blog/${catSlug}/${post.slug || slugify(post.title, "article")}`;

  const save = async (publish?: boolean) => {
    if (!post.title.trim()) return toast("error", "Title is required");
    if (!post.category.trim()) return toast("error", "Category is required");
    setSaving(publish ? "publish" : "draft");
    const body = {
      ...post,
      isPublished: publish === undefined ? post.isPublished : publish,
      publishedAt: post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined,
      slug: post.slug || slugify(post.title, "article"),
    };
    try {
      const r = postId
        ? await adminFetch<{ data: unknown }>(`/api/admin/blogs/${postId}`, { method: "PUT", body: JSON.stringify(body) })
        : await adminFetch<{ data: unknown }>("/api/admin/blogs", { method: "POST", body: JSON.stringify(body) });
      const p = fromServer(r.data);
      setPost(p);
      setSaved(JSON.stringify(p));
      setSlugTouched(true);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const newId = (r.data as any).id as string;
      const fresh = cats.find((c) => c.name.toLowerCase() === p.category.toLowerCase())?.slug || slugify(p.category);
      setServerPath(`/blog/${fresh}/${p.slug}`);
      adminFetch<{ categories: CategoryWithCounts[] }>("/api/admin/blog-categories").then((x) => setCats(x.categories)).catch(() => {});
      toast("ok", p.isPublished ? (publish ? "Published" : "Saved") : "Draft saved");
      if (!postId) {
        setPostId(newId);
        router.replace(`/admin/blogs/edit/${newId}`);
      }
    } catch (e) {
      toast("error", (e as Error).message);
    } finally {
      setSaving("");
    }
  };

  const addTag = (raw: string) => {
    const parts = raw.split(",").map((t) => t.trim()).filter(Boolean);
    if (!parts.length) return;
    const next = [...post.tags];
    for (const t of parts) if (!next.some((x) => x.toLowerCase() === t.toLowerCase())) next.push(t.slice(0, 50));
    set("tags", next);
    setTagInput("");
  };

  const leave = (e: React.MouseEvent) => {
    if (dirty && !confirm("You have unsaved changes. Leave without saving?")) e.preventDefault();
  };

  const tables = post.comparisonTables;
  const setTable = (i: number, t: ComparisonTable) => set("comparisonTables", tables.map((x, j) => (j === i ? t : x)));

  return (
    <div className="pb-24">
      {/* Sticky action bar */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E5E0D8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-2">
          <Link href="/admin/blogs" onClick={leave} className="flex items-center gap-1 text-sm font-semibold text-[#475569] hover:text-[#1B315B] mr-auto">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          {dirty && <span className="text-xs text-orange-600 font-semibold">Unsaved changes</span>}
          <Button
            variant="ghost"
            disabled={!postId}
            title={postId ? "Open the saved version in a new tab" : "Save first to preview"}
            onClick={() => window.open(`${previewPath}?preview=true`, "_blank")}
          >
            <Eye className="w-4 h-4" /> Preview
          </Button>
          <Button variant="ghost" onClick={() => save(post.isPublished ? undefined : false)} disabled={!!saving}>
            {saving === "draft" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {post.isPublished && postId ? "Save" : "Save draft"}
          </Button>
          <Button variant="gold" onClick={() => save(true)} disabled={!!saving}>
            {saving === "publish" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            {post.isPublished && postId ? "Update" : "Publish"}
          </Button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-4">
        <h1 className="text-2xl font-bold">{postId ? "Edit article" : "New article"}</h1>

        <Section title="Basics">
          <Field label="Title" required count={post.title.length}>
            <input
              className={`${inputCls} text-base font-semibold`}
              value={post.title}
              onChange={(e) => {
                const title = e.target.value;
                setPost({ ...post, title, slug: slugTouched ? post.slug : slugify(title, "article") });
              }}
            />
          </Field>
          <Field label="URL slug" required hint={<>Full address: {previewPath.replace(/\/[^/]*$/, "/")}<b>{post.slug || "…"}</b></>}>
            <input
              className={inputCls}
              value={post.slug}
              onChange={(e) => {
                setSlugTouched(true);
                set("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-"));
              }}
            />
          </Field>
          <Field label="Category" required>
            <select
              className={inputCls}
              value={customCat ? "__custom" : post.category}
              onChange={(e) => {
                if (e.target.value === "__custom") {
                  setCustomCat(true);
                  set("category", "");
                } else {
                  setCustomCat(false);
                  set("category", e.target.value);
                }
              }}
            >
              {!cats.some((c) => c.name === "General") && <option value="General">General</option>}
              {cats.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
              <option value="__custom">Custom…</option>
            </select>
          </Field>
          {customCat && (
            <Field label="New category name" hint="It is added to the category list when you save.">
              <input className={inputCls} maxLength={60} value={post.category} onChange={(e) => set("category", e.target.value)} />
            </Field>
          )}
          <Field label="Excerpt" hint="Shown on listing cards." count={post.excerpt.length} max={300}>
            <textarea className={inputCls} rows={3} value={post.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
          </Field>
        </Section>

        <Section title="Cover image">
          <ImagePicker value={post.coverImage} onChange={(v) => set("coverImage", v)} aspect={16 / 9} outputWidth={1600} label="Cover image" />
          <Field label="Image description (alt text)">
            <input className={inputCls} value={post.coverImageAlt} onChange={(e) => set("coverImageAlt", e.target.value)} />
          </Field>
        </Section>

        <Section title="Article content">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
            <div className="space-y-1">
              <textarea
                ref={contentRef}
                className={`${inputCls} font-mono text-[13px] leading-relaxed min-h-[520px] resize-y`}
                value={post.content}
                onChange={(e) => set("content", e.target.value)}
                placeholder={"Intro paragraph…\n\n## Quick Answer\n\n- Point one\n- Point two\n\n## First section\n\nText…\n\n## FAQs\n\n### A question?\n\nThe answer."}
              />
              <p className="text-xs text-[#64748B]">
                {stats.wordCount.toLocaleString("en-IN")} words · {stats.readTime}
              </p>
            </div>
            <div className="text-xs bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg p-3 space-y-1.5 self-start">
              <p className="font-bold text-[#1B315B] mb-1">Format (Markdown, no HTML)</p>
              {CHEATSHEET.map(([a, b]) => (
                <div key={a}>
                  <code className="text-[#9A7A3A]">{a}</code>
                  <span className="text-[#64748B]"> → {b}</span>
                </div>
              ))}
              <p className="text-[#64748B] pt-1">Links: https://…, /page, #section, mailto: or tel: only.</p>
            </div>
          </div>
        </Section>

        <Section title="Tags">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span key={t} className="inline-flex items-center gap-1 bg-[#F8F6F0] border border-[#E5E0D8] rounded-full px-3 py-1 text-xs font-semibold">
                #{t}
                <button type="button" onClick={() => set("tags", post.tags.filter((x) => x !== t))} aria-label={`Remove ${t}`}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <input
            className={inputCls}
            placeholder="Type a tag and press Enter or comma"
            value={tagInput}
            onChange={(e) => (e.target.value.includes(",") ? addTag(e.target.value) : setTagInput(e.target.value))}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addTag(tagInput);
              } else if (e.key === "Backspace" && !tagInput && post.tags.length) set("tags", post.tags.slice(0, -1));
            }}
            onBlur={() => addTag(tagInput)}
          />
        </Section>

        <Section title="Publishing">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Publish date & time" hint="Can be back-dated. Shown as the article date.">
              <input type="datetime-local" className={inputCls} value={post.publishedAt} onChange={(e) => set("publishedAt", e.target.value)} />
            </Field>
            <div className="flex flex-col gap-3 justify-center">
              <Switch checked={post.isPublished} onChange={(v) => set("isPublished", v)} label="Published (live on the site)" />
              <Switch checked={post.isFeatured} onChange={(v) => set("isFeatured", v)} label="Featured" />
            </div>
            <Field label="Author name">
              <input className={inputCls} value={post.authorName} onChange={(e) => set("authorName", e.target.value)} />
            </Field>
            <Field label="Author title">
              <input className={inputCls} placeholder="e.g. Assistant Professor of Law" value={post.authorTitle} onChange={(e) => set("authorTitle", e.target.value)} />
            </Field>
            <Field label="Author photo URL">
              <input className={inputCls} value={post.authorAvatar} onChange={(e) => set("authorAvatar", e.target.value)} />
            </Field>
            <Field label="Author profile URL">
              <input className={inputCls} value={post.authorUrl} onChange={(e) => set("authorUrl", e.target.value)} />
            </Field>
            <Field label="Location">
              <input className={inputCls} value={post.location} onChange={(e) => set("location", e.target.value)} />
            </Field>
            <Field label="Publisher">
              <input className={inputCls} value={post.publisherName} onChange={(e) => set("publisherName", e.target.value)} />
            </Field>
          </div>
        </Section>

        <Section title="SEO" defaultOpen={false}>
          <Field label="Meta title" hint="About 60 characters. Empty = article title." count={post.metaTitle.length} max={60}>
            <input className={inputCls} value={post.metaTitle} onChange={(e) => set("metaTitle", e.target.value)} />
          </Field>
          <Field label="Meta description" hint="155–160 characters works best. Empty = excerpt." count={post.metaDescription.length} max={160}>
            <textarea className={inputCls} rows={3} value={post.metaDescription} onChange={(e) => set("metaDescription", e.target.value)} />
          </Field>
          <Field label="Canonical URL" hint="Leave empty to use this article's own address.">
            <input className={inputCls} value={post.canonicalUrl} onChange={(e) => set("canonicalUrl", e.target.value)} />
          </Field>
          <Field label="Social share image URL" hint="Empty = cover image.">
            <input className={inputCls} value={post.ogImage} onChange={(e) => set("ogImage", e.target.value)} />
          </Field>
          <Field label="Schema type" hint={SCHEMA_HELP[post.schemaType]}>
            <select className={inputCls} value={post.schemaType} onChange={(e) => set("schemaType", e.target.value)}>
              {SCHEMA_TYPES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </Field>
        </Section>

        <Section title="Extra FAQs & comparison tables" defaultOpen={false}>
          <p className="text-xs text-[#64748B]">FAQs here are added after the ones written in the content under “## FAQs”.</p>
          {post.faqs.map((f, i) => (
            <div key={i} className="border border-[#E5E0D8] rounded-lg p-3 space-y-2">
              <div className="flex gap-2">
                <input
                  className={inputCls}
                  placeholder="Question"
                  value={f.question}
                  onChange={(e) => set("faqs", post.faqs.map((x, j) => (j === i ? { ...x, question: e.target.value } : x)))}
                />
                <button type="button" onClick={() => set("faqs", post.faqs.filter((_, j) => j !== i))} className="p-2 text-red-600" aria-label="Remove FAQ">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <textarea
                className={inputCls}
                rows={2}
                placeholder="Answer"
                value={f.answer}
                onChange={(e) => set("faqs", post.faqs.map((x, j) => (j === i ? { ...x, answer: e.target.value } : x)))}
              />
            </div>
          ))}
          <Button variant="ghost" onClick={() => set("faqs", [...post.faqs, { question: "", answer: "" }])}>
            <Plus className="w-4 h-4" /> Add FAQ
          </Button>

          <hr className="border-[#E5E0D8]" />

          {tables.map((t, i) => (
            <div key={i} className="border border-[#E5E0D8] rounded-lg p-3 space-y-2">
              <div className="flex gap-2">
                <input className={inputCls} placeholder="Table title" value={t.title} onChange={(e) => setTable(i, { ...t, title: e.target.value })} />
                <button type="button" onClick={() => set("comparisonTables", tables.filter((_, j) => j !== i))} className="p-2 text-red-600" aria-label="Remove table">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="text-sm">
                  <thead>
                    <tr>
                      {t.headers.map((h, ci) => (
                        <th key={ci} className="p-1">
                          <input
                            className={`${inputCls} font-semibold min-w-[120px]`}
                            placeholder={`Header ${ci + 1}`}
                            value={h}
                            onChange={(e) => setTable(i, { ...t, headers: t.headers.map((x, k) => (k === ci ? e.target.value : x)) })}
                          />
                        </th>
                      ))}
                      <th className="p-1">
                        <button
                          type="button"
                          className="text-xs text-[#9A7A3A] font-semibold whitespace-nowrap"
                          onClick={() => setTable(i, { ...t, headers: [...t.headers, ""], rows: t.rows.map((r) => [...r, ""]) })}
                        >
                          + column
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {t.rows.map((r, ri) => (
                      <tr key={ri}>
                        {t.headers.map((_, ci) => (
                          <td key={ci} className="p-1">
                            <input
                              className={`${inputCls} min-w-[120px]`}
                              value={r[ci] || ""}
                              onChange={(e) =>
                                setTable(i, {
                                  ...t,
                                  rows: t.rows.map((row, k) => (k === ri ? t.headers.map((__, c) => (c === ci ? e.target.value : row[c] || "")) : row)),
                                })
                              }
                            />
                          </td>
                        ))}
                        <td className="p-1">
                          <button type="button" onClick={() => setTable(i, { ...t, rows: t.rows.filter((_, k) => k !== ri) })} className="p-1 text-red-600" aria-label="Remove row">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex gap-3">
                <button type="button" className="text-xs text-[#9A7A3A] font-semibold" onClick={() => setTable(i, { ...t, rows: [...t.rows, t.headers.map(() => "")] })}>
                  + row
                </button>
                {t.headers.length > 1 && (
                  <button
                    type="button"
                    className="text-xs text-red-600 font-semibold"
                    onClick={() => setTable(i, { ...t, headers: t.headers.slice(0, -1), rows: t.rows.map((r) => r.slice(0, t.headers.length - 1)) })}
                  >
                    − last column
                  </button>
                )}
              </div>
            </div>
          ))}
          <Button variant="ghost" onClick={() => set("comparisonTables", [...tables, { title: "", headers: ["", "", ""], rows: [["", "", ""]] }])}>
            <Plus className="w-4 h-4" /> Add comparison table
          </Button>
        </Section>

        <Section title="End-of-article call to action" defaultOpen={false}>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Heading">
              <input className={inputCls} placeholder="e.g. Ready to start your law career?" value={post.ctaTitle} onChange={(e) => set("ctaTitle", e.target.value)} />
            </Field>
            <Field label="Button text">
              <input className={inputCls} placeholder="e.g. Apply now →" value={post.ctaButtonText} onChange={(e) => set("ctaButtonText", e.target.value)} />
            </Field>
            <Field label="Description">
              <textarea className={inputCls} rows={2} value={post.ctaDescription} onChange={(e) => set("ctaDescription", e.target.value)} />
            </Field>
            <Field label="Button link" hint="e.g. /admissions or https://…">
              <input className={inputCls} value={post.ctaButtonUrl} onChange={(e) => set("ctaButtonUrl", e.target.value)} />
            </Field>
          </div>
          <p className="text-xs text-[#64748B]">The box only shows when a heading is filled in.</p>
        </Section>

        <Section title="Options" defaultOpen={false}>
          <Switch checked={post.showSidebarForm} onChange={(v) => set("showSidebarForm", v)} label="Show the Enquire Now form beside this article" />
        </Section>
      </div>
    </div>
  );
}
