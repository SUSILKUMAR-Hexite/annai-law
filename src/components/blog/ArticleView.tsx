"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Eye,
  Home,
  ListOrdered,
  Mail,
  MessageCircle,
  Pause,
  Play,
  Square,
  Volume2,
  Zap,
  Check,
} from "lucide-react";
import { Blocks, DataTable, Inlines, Markdown } from "./ArticleBody";
import EnquiryForm from "./EnquiryForm";
import { formatDate } from "./PostCard";
import { mergeFaqs, splitArticle, stripMarkdown } from "@/lib/blog/sections";
import type { ComparisonTable, EnquiryForm as FormConfig, Faq } from "@/lib/blog/core";

export type ViewPost = {
  id: string;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  authorName: string;
  authorTitle: string | null;
  authorAvatar: string | null;
  authorUrl: string | null;
  coverImage: string | null;
  coverImageAlt: string | null;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  views: number;
  isPublished: boolean;
  excerpt: string | null;
  content: string;
  faqs: Faq[] | null;
  comparisonTables: ComparisonTable[] | null;
  ctaTitle: string | null;
  ctaDescription: string | null;
  ctaButtonText: string | null;
  ctaButtonUrl: string | null;
  showSidebarForm: boolean;
};

export type RelatedPost = {
  id: string;
  title: string;
  path: string;
  coverImage: string | null;
  coverImageAlt: string | null;
  publishedAt: string;
  readTime: string;
};

type Props = {
  post: ViewPost;
  related: RelatedPost[];
  category: { name: string; slug: string; isPublic?: boolean } | null;
  form: FormConfig | null;
  preview?: boolean;
};

const HEADER_OFFSET = 96;
const noopSubscribe = () => () => {};
const BANNER_H = 40;

export default function ArticleView({ post, related, category, form, preview = false }: Props) {
  const split = useMemo(() => splitArticle(post.content), [post.content]);
  const faqs = useMemo(() => mergeFaqs(split.faqs, post.faqs || []), [split.faqs, post.faqs]);
  const faqId = split.faqId || "faqs";
  const faqTitle = split.faqTitle || "Frequently Asked Questions";

  const toc = useMemo(() => {
    const t: { id: string; title: string }[] = [];
    if (split.quickAnswer) t.push({ id: split.quickAnswer.id, title: "Quick Answer" });
    for (const s of split.sections) t.push({ id: s.id, title: s.title });
    if (faqs.length) t.push({ id: faqId, title: faqTitle });
    return t;
  }, [split, faqs.length, faqId, faqTitle]);

  const offset = HEADER_OFFSET + (preview ? BANNER_H : 0);

  // Draft preview: title marker.
  useEffect(() => {
    if (!preview) return;
    const old = document.title;
    document.title = `${post.title} (Draft Preview)`;
    return () => {
      document.title = old;
    };
  }, [preview, post.title]);

  // Scrollspy: the last heading that has scrolled under the header.
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    if (!toc.length) return;
    const onScroll = () => {
      let current = "";
      for (const item of toc) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top - offset - 8 <= 0) current = item.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [toc, offset]);

  const jump = useCallback(
    (id: string) => (e: React.MouseEvent) => {
      e.preventDefault();
      const el = document.getElementById(id);
      if (!el) return;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
    },
    [offset]
  );

  const showForm = !!form?.enabled && post.showSidebarForm !== false;
  const updated = post.updatedAt || post.publishedAt;
  const catLink = category?.isPublic ? `/blogs/${category.slug}` : null;

  return (
    <>
      {preview && (
        <>
          <style>{`header.sticky{top:${BANNER_H}px !important} body{padding-top:${BANNER_H}px}`}</style>
          <div
            className="fixed top-0 inset-x-0 z-[60] bg-orange-500 text-white text-xs sm:text-sm font-bold flex items-center justify-center px-3 text-center"
            style={{ height: BANNER_H }}
          >
            PREVIEW MODE: this article is a draft and not publicly live
          </div>
        </>
      )}

      {/* Hero */}
      <section className="bg-[#1B315B] text-white border-b-2 border-[#C5A059]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-5">
            {post.category && (
              <span className="inline-block text-[10px] font-bold text-[#C5A059] uppercase tracking-widest bg-[#122342] px-3 py-1 rounded border border-[#C5A059]/30">
                {post.category}
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight">{post.title}</h1>
            {post.excerpt && <p className="text-slate-300 leading-relaxed">{post.excerpt}</p>}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                {post.authorAvatar && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={post.authorAvatar} alt="" className="w-8 h-8 rounded-full object-cover border border-[#C5A059]/50" />
                )}
                <span>
                  {post.authorUrl ? (
                    <a href={post.authorUrl} className="font-semibold text-white hover:text-[#C5A059]">
                      {post.authorName}
                    </a>
                  ) : (
                    <span className="font-semibold text-white">{post.authorName}</span>
                  )}
                  {post.authorTitle && <span className="text-slate-400">, {post.authorTitle}</span>}
                </span>
              </span>
              <span className="flex items-center gap-1">
                <CalendarDays className="w-4 h-4 text-[#C5A059]" /> Last updated {formatDate(updated)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-[#C5A059]" /> {post.readTime}
              </span>
            </div>
          </div>
          {post.coverImage && (
            <div className="aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl bg-[#122342]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.coverImage} alt={post.coverImageAlt || post.title} className="w-full h-full object-cover" />
            </div>
          )}
        </div>
      </section>

      {/* Meta bar + breadcrumb */}
      <div className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3 text-sm text-[#64748B]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-[#C5A059]" /> {post.readTime}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4 text-[#C5A059]" /> {post.views.toLocaleString("en-IN")} views
            </span>
            {post.category &&
              (catLink ? (
                <Link href={catLink} className="text-xs font-bold uppercase text-[#9A7A3A] bg-[#FAF8F5] border border-[#E5E0D8] px-2 py-1 rounded hover:border-[#C5A059]">
                  {post.category}
                </Link>
              ) : (
                <span className="text-xs font-bold uppercase text-[#9A7A3A] bg-[#FAF8F5] border border-[#E5E0D8] px-2 py-1 rounded">
                  {post.category}
                </span>
              ))}
          </div>
          <ShareButtons title={post.title} />
        </div>
        <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-3 text-xs text-[#64748B] flex flex-wrap items-center gap-1">
          <Link href="/" className="flex items-center gap-1 hover:text-[#9A7A3A]">
            <Home className="w-3 h-3" /> Home
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/blogs" className="hover:text-[#9A7A3A]">
            Blog
          </Link>
          {post.category && (
            <>
              <ChevronRight className="w-3 h-3" />
              {catLink ? (
                <Link href={catLink} className="hover:text-[#9A7A3A]">
                  {post.category}
                </Link>
              ) : (
                <span>{post.category}</span>
              )}
            </>
          )}
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#1B315B] font-semibold line-clamp-1">{post.title}</span>
        </nav>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_340px]">
        {/* Guide */}
        <aside className="hidden lg:block">
          {toc.length > 0 && (
            <div className="sticky" style={{ top: offset }}>
              <p className="text-xs font-bold uppercase tracking-wider text-[#9A7A3A] mb-3 flex items-center gap-2">
                <ListOrdered className="w-4 h-4" /> In this guide
              </p>
              <ul className="space-y-1 border-l border-[#E5E0D8]">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      onClick={jump(t.id)}
                      className={`block -ml-px pl-3 py-1.5 text-sm border-l-2 transition ${
                        active === t.id
                          ? "border-[#C5A059] text-[#1B315B] font-semibold"
                          : "border-transparent text-[#64748B] hover:text-[#1B315B]"
                      }`}
                    >
                      {t.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* Article */}
        <article className="min-w-0 bg-white border border-[#E5E0D8] rounded-2xl p-5 sm:p-8 shadow-sm">
          <ListenPlayer post={post} split={split} faqs={faqs} />

          {/* Mobile guide */}
          {toc.length > 0 && (
            <details className="lg:hidden mb-6 rounded-xl border border-[#E5E0D8] bg-[#FAF8F5]">
              <summary className="cursor-pointer px-4 py-3 text-sm font-bold text-[#1B315B] flex items-center gap-2">
                <ListOrdered className="w-4 h-4 text-[#C5A059]" /> In this guide
              </summary>
              <ul className="px-4 pb-3 space-y-1">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} onClick={jump(t.id)} className="text-sm text-[#475569] hover:text-[#1B315B]">
                      {t.title}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}

          <Blocks blocks={split.introBlocks} />

          {split.quickAnswer && (
            <section
              id={split.quickAnswer.id}
              className="my-8 rounded-2xl border border-[#C5A059]/50 bg-gradient-to-br from-[#FFF9EC] to-[#FAF8F5] p-5 sm:p-6"
              style={{ scrollMarginTop: offset }}
            >
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#1B315B] mb-3">
                <Zap className="w-5 h-5 text-[#C5A059]" /> {split.quickAnswer.title}
              </h2>
              {split.quickAnswer.text && (
                <p className="text-[#334155] leading-relaxed mb-3">
                  <Inlines text={split.quickAnswer.text} />
                </p>
              )}
              {split.quickAnswer.points.length > 0 && (
                <ul className="space-y-2">
                  {split.quickAnswer.points.map((p, i) => (
                    <li key={i} className="flex gap-3 text-[#334155]">
                      <Check className="w-4 h-4 mt-1 text-emerald-600 shrink-0" />
                      <span>
                        <Inlines text={p} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {split.sections.map((s) => (
            <section key={s.id} className="mt-10">
              <h2 id={s.id} className="text-2xl font-bold text-[#1B315B] mb-2" style={{ scrollMarginTop: offset }}>
                {s.title}
              </h2>
              <Blocks blocks={s.blocks} />
            </section>
          ))}

          {(post.comparisonTables || []).map((t, i) => (
            <section key={i} className="mt-10">
              {t.title && <h3 className="text-xl font-bold text-[#1B315B]">{t.title}</h3>}
              <DataTable headers={t.headers} rows={t.rows} highlightFirst />
            </section>
          ))}

          {faqs.length > 0 && (
            <section id={faqId} className="mt-12" style={{ scrollMarginTop: offset }}>
              <h2 className="text-2xl font-bold text-[#1B315B] mb-2">{faqTitle}</h2>
              {split.faqLead && <Markdown text={split.faqLead} />}
              <div className="mt-4 divide-y divide-[#E5E0D8] border border-[#E5E0D8] rounded-xl overflow-hidden">
                {faqs.map((f, i) => (
                  <FaqItem key={i} faq={f} defaultOpen={i === 0} />
                ))}
              </div>
            </section>
          )}

          {post.ctaTitle && (
            <section className="mt-12 rounded-2xl bg-[#1B315B] text-white p-6 sm:p-8 border-b-4 border-[#C5A059]">
              <h2 className="text-xl sm:text-2xl font-bold">{post.ctaTitle}</h2>
              {post.ctaDescription && <p className="text-slate-300 mt-2">{post.ctaDescription}</p>}
              {post.ctaButtonUrl && (
                <a
                  href={post.ctaButtonUrl}
                  className="inline-block mt-5 bg-[#C5A059] hover:bg-[#B08D48] text-[#1B315B] font-bold px-6 py-3 rounded-lg text-sm"
                  {...(/^https?:\/\//i.test(post.ctaButtonUrl) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {post.ctaButtonText || "Learn more"}
                </a>
              )}
            </section>
          )}

          {post.tags.length > 0 && (
            <div className="mt-10 pt-6 border-t border-[#E5E0D8] flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className="text-xs font-semibold text-[#475569] bg-[#F8F6F0] border border-[#E5E0D8] rounded-full px-3 py-1">
                  #{t}
                </span>
              ))}
            </div>
          )}
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-2 xl:col-span-1 min-w-0">
          <div className="xl:sticky space-y-6" style={{ top: offset }}>
            {showForm && <EnquiryForm form={form} blogSlug={post.slug} />}
            {related.length > 0 && (
              <div className="bg-white border border-[#E5E0D8] rounded-2xl p-5 shadow-sm">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#9A7A3A] mb-4">Recommended</h2>
                <ul className="space-y-4">
                  {related.map((r) => (
                    <li key={r.id}>
                      <Link href={r.path} className="flex gap-3 group">
                        <div className="w-20 h-14 rounded-lg overflow-hidden bg-[#F1EEE6] shrink-0">
                          {r.coverImage && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={r.coverImage} alt={r.coverImageAlt || ""} loading="lazy" className="w-full h-full object-cover" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#1B315B] leading-snug line-clamp-2 group-hover:text-[#9A7A3A]">{r.title}</p>
                          <p className="text-[11px] text-[#64748B] mt-1">
                            {formatDate(r.publishedAt)} · {r.readTime}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}

function FaqItem({ faq, defaultOpen }: { faq: Faq; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="bg-white">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 font-semibold text-[#1B315B] hover:bg-[#FAF8F5]"
      >
        <span>
          <Inlines text={faq.question} />
        </span>
        <ChevronDown className={`w-5 h-5 text-[#C5A059] shrink-0 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-5 pb-4 -mt-2">
          <Markdown text={faq.answer} />
        </div>
      )}
    </div>
  );
}

const Glyph = (text: string) =>
  function GlyphIcon({ className }: { className?: string }) {
    return <span className={`${className || ""} inline-flex items-center justify-center text-[13px] font-bold leading-none`}>{text}</span>;
  };
const LinkedinIcon = Glyph("in");
const XIcon = Glyph("X");
const FacebookIcon = Glyph("f");

function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = useSyncExternalStore(noopSubscribe, () => window.location.href.split("#")[0], () => "");
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, Icon: MessageCircle },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, Icon: LinkedinIcon },
    { label: "X", href: `https://twitter.com/intent/tweet?text=${t}&url=${u}`, Icon: XIcon },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, Icon: FacebookIcon },
  ];
  const btn = "w-8 h-8 rounded-full border border-[#E5E0D8] flex items-center justify-center text-[#475569] hover:border-[#C5A059] hover:text-[#1B315B]";
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-semibold mr-1">Share</span>
      <button
        type="button"
        className={btn}
        aria-label="Copy link"
        title={copied ? "Copied" : "Copy link"}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            /* clipboard blocked */
          }
        }}
      >
        {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
      </button>
      {links.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${label}`} className={btn}>
          <Icon className="w-4 h-4" />
        </a>
      ))}
      <a href={`mailto:?subject=${t}&body=${u}`} aria-label="Share by email" className={btn}>
        <Mail className="w-4 h-4" />
      </a>
    </div>
  );
}

// ─── Listen to this article (Web Speech API) ─────────────────────────────

function chunkText(text: string, max = 220): string[] {
  const sentences = text.replace(/\s+/g, " ").trim().match(/[^.!?]+[.!?]+["')\]]*|\S[^.!?]*$/g) || [];
  const out: string[] = [];
  let cur = "";
  for (const s0 of sentences) {
    let s = s0.trim();
    while (s.length > max) {
      const cut = s.lastIndexOf(" ", max) > 40 ? s.lastIndexOf(" ", max) : max;
      if (cur) {
        out.push(cur);
        cur = "";
      }
      out.push(s.slice(0, cut).trim());
      s = s.slice(cut).trim();
    }
    if (!s) continue;
    if ((cur + " " + s).trim().length > max) {
      if (cur) out.push(cur);
      cur = s;
    } else cur = (cur + " " + s).trim();
  }
  if (cur) out.push(cur);
  return out;
}

function speakableBody(md: string): string {
  // Tables, images and rules are skipped.
  const lines = md.split("\n").filter((l) => !/^\s*\|/.test(l) && !/^\s*!\[/.test(l) && !/^\s*([-*_])\1{2,}\s*$/.test(l));
  return stripMarkdown(lines.join("\n"));
}

function ListenPlayer({ post, split, faqs }: { post: ViewPost; split: ReturnType<typeof splitArticle>; faqs: Faq[] }) {
  const supported = useSyncExternalStore(noopSubscribe, () => "speechSynthesis" in window, () => false);
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");
  const run = useRef(0);

  useEffect(() => {
    const myRun = run;
    return () => {
      myRun.current++;
      if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, [post.id]);

  const utterances = useMemo(() => {
    const parts: string[] = [post.title];
    parts.push(...chunkText(speakableBody(split.intro)));
    if (split.quickAnswer) {
      parts.push(split.quickAnswer.title);
      parts.push(...chunkText(stripMarkdown([split.quickAnswer.text, ...split.quickAnswer.points].join(". "))));
    }
    for (const s of split.sections) {
      parts.push(s.title);
      parts.push(...chunkText(speakableBody(s.body)));
    }
    for (const f of faqs) {
      parts.push(stripMarkdown(f.question));
      parts.push(...chunkText(speakableBody(f.answer)));
    }
    return parts.filter((p) => p.trim());
  }, [post.title, split, faqs]);

  if (!supported) return null;

  const play = () => {
    const synth = window.speechSynthesis;
    if (state === "paused") {
      synth.resume();
      setState("playing");
      return;
    }
    synth.cancel();
    const id = ++run.current;
    const lang = document.documentElement.lang || "en-IN";
    const voices = synth.getVoices();
    const voice =
      voices.find((v) => v.lang === lang) || voices.find((v) => v.lang.startsWith("en-IN")) || voices.find((v) => v.lang.startsWith("en"));
    let i = 0;
    const next = () => {
      if (run.current !== id) return;
      if (i >= utterances.length) {
        setState("idle");
        return;
      }
      const u = new SpeechSynthesisUtterance(utterances[i++]);
      if (voice) u.voice = voice;
      u.lang = voice?.lang || "en-IN";
      u.onend = () => run.current === id && next();
      u.onerror = () => run.current === id && next();
      synth.speak(u);
    };
    setState("playing");
    next();
  };

  const pause = () => {
    window.speechSynthesis.pause();
    setState("paused");
  };
  const stop = () => {
    run.current++;
    window.speechSynthesis.cancel();
    setState("idle");
  };

  const btn = "w-9 h-9 rounded-full flex items-center justify-center transition";
  return (
    <div className="mb-6 flex items-center gap-3 rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-4 py-3">
      <Volume2 className="w-5 h-5 text-[#C5A059]" />
      <span className="text-sm font-semibold text-[#1B315B] flex-1">Listen to this article</span>
      {state === "playing" ? (
        <button type="button" onClick={pause} aria-label="Pause" className={`${btn} bg-[#1B315B] text-white`}>
          <Pause className="w-4 h-4" />
        </button>
      ) : (
        <button type="button" onClick={play} aria-label={state === "paused" ? "Resume" : "Play"} className={`${btn} bg-[#1B315B] text-white`}>
          <Play className="w-4 h-4" />
        </button>
      )}
      {state !== "idle" && (
        <button type="button" onClick={stop} aria-label="Stop" className={`${btn} border border-[#E5E0D8] text-[#475569]`}>
          <Square className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
