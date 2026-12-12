/**
 * Blog article Markdown: a restricted dialect parsed into plain data.
 * Rendering (React) lives in components/blog/ArticleBody.tsx; nothing here
 * produces HTML. Unit-tested in tests/blog-sections.test.ts.
 */

export type Inline =
  | { t: "text"; v: string }
  | { t: "code"; v: string }
  | { t: "b"; c: Inline[] }
  | { t: "i"; c: Inline[] }
  | { t: "a"; href: string; c: Inline[] };

export type Block =
  | { type: "p"; text: string }
  | { type: "h3" | "h4"; text: string; id: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "hr" }
  | { type: "img"; alt: string; src: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "code"; text: string };

export type Section = { id: string; title: string; body: string; blocks: Block[] };
export type QuickAnswer = { id: string; title: string; text: string; points: string[] };
export type Faq = { question: string; answer: string };

export type SplitArticle = {
  intro: string;
  introBlocks: Block[];
  quickAnswer: QuickAnswer | null;
  sections: Section[];
  faqs: Faq[];
  faqTitle: string;
  faqLead: string;
  faqId: string;
};

export const QUICK_ANSWER_RE = /\b(quick|short)\s+answers?\b|\btl;?\s?dr\b/i;
export const FAQ_RE = /\bfaqs?\b|frequently\s+asked\s+questions?|people\s+also\s+ask/i;

const FENCE_RE = /^\s*```/;
const HR_RE = /^(\*\s*){3,}$|^(-\s*){3,}$|^(_\s*){3,}$/;
const SEP_RE = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$|^\s*\|\s*:?-{2,}:?\s*\|\s*$/;

export const normalizeNewlines = (s: unknown) => String(s ?? "").replace(/\r\n?/g, "\n");

// ─── Headings & ids ───────────────────────────────────────────────────────

export function slugifyHeading(text: string): string {
  const s = stripMarkdown(text)
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
  return s || "section";
}

/** Returns a function that hands out unique ids: base, base-2, base-3 … */
export function idAllocator() {
  const used = new Set<string>();
  return (base: string) => {
    let id = base;
    let n = 1;
    while (used.has(id)) id = `${base}-${++n}`;
    used.add(id);
    return id;
  };
}

// ─── Tables ───────────────────────────────────────────────────────────────

export function splitRow(line: string): string[] {
  let s = line.trim();
  if (s.startsWith("|")) s = s.slice(1);
  if (s.endsWith("|") && !s.endsWith("\\|")) s = s.slice(0, -1);
  const cells: string[] = [];
  let cur = "";
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "\\" && s[i + 1] === "|") {
      cur += "|";
      i++;
    } else if (s[i] === "|") {
      cells.push(cur.trim());
      cur = "";
    } else cur += s[i];
  }
  cells.push(cur.trim());
  return cells;
}

export function startsTable(lines: string[], i: number): boolean {
  const a = lines[i];
  const b = lines[i + 1];
  return !!a && !!b && a.includes("|") && SEP_RE.test(b);
}

export function readTable(lines: string[], i: number): { headers: string[]; rows: string[][]; next: number } {
  const headers = splitRow(lines[i]);
  const rows: string[][] = [];
  let j = i + 2;
  while (j < lines.length && lines[j].trim() && lines[j].includes("|")) {
    rows.push(splitRow(lines[j]));
    j++;
  }
  return { headers, rows, next: j };
}

// ─── Inline ───────────────────────────────────────────────────────────────

export function isSafeHref(href: string): boolean {
  return /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(href.trim());
}

const INLINE_RE = /`([^`]+)`|\*\*(.+?)\*\*|\*([^*\s](?:[^*]*[^*\s])?)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function parseInline(text: string): Inline[] {
  const out: Inline[] = [];
  let last = 0;
  INLINE_RE.lastIndex = 0;
  const src = String(text ?? "");
  for (const m of src.matchAll(INLINE_RE)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push({ t: "text", v: src.slice(last, idx) });
    if (m[1] !== undefined) out.push({ t: "code", v: m[1] });
    else if (m[2] !== undefined) out.push({ t: "b", c: parseInline(m[2]) });
    else if (m[3] !== undefined) out.push({ t: "i", c: parseInline(m[3]) });
    else if (m[4] !== undefined) {
      const href = m[5];
      if (isSafeHref(href)) out.push({ t: "a", href, c: parseInline(m[4]) });
      else out.push({ t: "text", v: m[4] });
    }
    last = idx + m[0].length;
  }
  if (last < src.length) out.push({ t: "text", v: src.slice(last) });
  return out;
}

// ─── Blocks ───────────────────────────────────────────────────────────────

const LIST_UL = /^\s*[-*+]\s+(.*)$/;
const LIST_OL = /^\s*\d+[.)]\s+(.*)$/;
const IMG_RE = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)$/;

export function parseBlocks(md: string, allocId: (base: string) => string = idAllocator()): Block[] {
  const lines = normalizeNewlines(md).split("\n");
  const blocks: Block[] = [];
  let para: string[] = [];
  const flush = () => {
    if (para.length) blocks.push({ type: "p", text: para.join(" ") });
    para = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const t = raw.trim();

    if (FENCE_RE.test(raw)) {
      flush();
      const code: string[] = [];
      i++;
      while (i < lines.length && !FENCE_RE.test(lines[i])) code.push(lines[i++]);
      blocks.push({ type: "code", text: code.join("\n") });
      continue;
    }
    if (!t) {
      flush();
      continue;
    }
    let m: RegExpMatchArray | null;
    if ((m = t.match(/^(#{1,6})\s+(.+)$/))) {
      flush();
      const level = m[1].length >= 4 ? "h4" : "h3";
      const text = m[2].replace(/\s+#+\s*$/, "").trim();
      blocks.push({ type: level, text, id: allocId(slugifyHeading(text)) });
      continue;
    }
    if (HR_RE.test(t)) {
      flush();
      blocks.push({ type: "hr" });
      continue;
    }
    if ((m = t.match(IMG_RE))) {
      flush();
      if (isSafeHref(m[2]) && !m[2].startsWith("#")) blocks.push({ type: "img", alt: m[1].trim(), src: m[2] });
      continue;
    }
    if (startsTable(lines, i)) {
      flush();
      const tbl = readTable(lines, i);
      blocks.push({ type: "table", headers: tbl.headers, rows: tbl.rows });
      i = tbl.next - 1;
      continue;
    }
    if (t.startsWith(">")) {
      flush();
      const q: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) q.push(lines[i++].trim().replace(/^>\s?/, ""));
      i--;
      blocks.push({ type: "quote", text: q.join("\n").trim() });
      continue;
    }
    const ul = raw.match(LIST_UL);
    const ol = raw.match(LIST_OL);
    if (ul || ol) {
      flush();
      const kind = ul ? "ul" : "ol";
      const re = ul ? LIST_UL : LIST_OL;
      const items: string[] = [];
      while (i < lines.length) {
        const l = lines[i];
        const mm = l.match(re);
        if (mm) items.push(mm[1].trim());
        else if (l.trim() && /^\s{2,}/.test(l) && items.length) items[items.length - 1] += " " + l.trim();
        else break;
        i++;
      }
      i--;
      blocks.push({ type: kind, items });
      continue;
    }
    para.push(t);
  }
  flush();
  return blocks;
}

// ─── Quick Answer ─────────────────────────────────────────────────────────

const ABBREV_END = /(?:\b[A-Z]{1,2}\.)+$|\b(?:e\.g|i\.e|etc|vs|Dr|Mr|Mrs|Ms|Prof|Adv|No|St|Sr|Jr|Govt|Hon)\.$/;

export function splitSentences(text: string): string[] {
  const pieces = text.trim().split(/(?<=[.!?])\s+(?=[A-Z0-9"“(])/);
  const out: string[] = [];
  for (const p of pieces) {
    if (out.length && ABBREV_END.test(out[out.length - 1])) out[out.length - 1] += " " + p;
    else out.push(p);
  }
  return out.map((s) => s.trim()).filter(Boolean);
}

/** Group items into at most n groups, keeping order and dropping nothing. */
export function groupInto(items: string[], n: number): string[] {
  if (items.length <= n) return items;
  const base = Math.floor(items.length / n);
  let extra = items.length % n;
  const out: string[] = [];
  let i = 0;
  for (let g = 0; g < n; g++) {
    const size = base + (extra-- > 0 ? 1 : 0);
    out.push(items.slice(i, i + size).join(" "));
    i += size;
  }
  return out;
}

export function quickAnswerParts(body: string): { text: string; points: string[] } {
  const items: string[] = [];
  const paras: string[] = [];
  let cur: string[] = [];
  const flush = () => {
    if (cur.length) paras.push(cur.join(" "));
    cur = [];
  };
  for (const raw of normalizeNewlines(body).split("\n")) {
    const t = raw.trim();
    if (!t) {
      flush();
      continue;
    }
    const m = t.match(/^(?:[-*+]|\d+[.)])\s+(.*)$/);
    if (m && !HR_RE.test(t)) {
      flush();
      items.push(m[1].trim());
      continue;
    }
    cur.push(t.replace(/^#{1,6}\s+/, ""));
  }
  flush();
  const text = paras.join("\n\n");
  if (items.length) return { text, points: items.slice(0, 4) };
  if (!text) return { text: "", points: [] };
  return { text: "", points: groupInto(splitSentences(text), 4) };
}

function quickAnswerTitle(heading: string): string {
  const m = heading.match(/(?:\b(?:quick|short)\s+answers?|\btl;?\s?dr)\s*[:\-–—]\s*(.+)$/i);
  const t = stripMarkdown(m ? m[1] : heading).trim();
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : "Quick Answer";
}

// ─── FAQs ─────────────────────────────────────────────────────────────────

const stripAnswerPrefix = (s: string) => s.replace(/^\s*(?:a|answer)\s*\d*\s*[:.)]\s*/i, "");
const cleanQuestion = (q: string) =>
  stripMarkdown(q.replace(/^\s*(?:q|question)\s*\d*\s*[:.)]\s*/i, ""))
    .replace(/\s*:\s*$/, "")
    .trim();

export function parseFaqs(body: string): { lead: string; faqs: Faq[] } {
  const lead: string[] = [];
  const faqs: Faq[] = [];
  let cur: { q: string; a: string[] } | null = null;
  let inFence = false;
  const push = () => {
    if (!cur) return;
    const question = cleanQuestion(cur.q);
    const answer = cur.a.join("\n").trim();
    if (question) faqs.push({ question, answer });
    cur = null;
  };

  for (const raw of normalizeNewlines(body).split("\n")) {
    const t = raw.trim();
    if (FENCE_RE.test(raw)) {
      inFence = !inFence;
      (cur ? cur.a : lead).push(raw);
      continue;
    }
    if (!inFence && t) {
      let q: string | null = null;
      let rest = "";
      let m: RegExpMatchArray | null;
      if ((m = t.match(/^#{3,6}\s+(.+)$/))) q = m[1];
      else if ((m = t.match(/^\*\*(.+?)\*\*\s*(.*)$/)) && /\?\s*:?\s*$/.test(m[1])) {
        q = m[1];
        rest = m[2];
      } else if ((m = t.match(/^(?:q|question)\s*\d*\s*[:.)]\s*(.+)$/i))) q = m[1];
      else if ((m = t.match(/^(?:\d+[.)]|[-*+])\s+(.+\?)$/))) q = m[1];
      else if (t.endsWith("?") && t.length <= 200 && !/^[>|!]/.test(t)) q = t;

      if (q) {
        push();
        cur = { q, a: rest ? [stripAnswerPrefix(rest)] : [] };
        continue;
      }
    }
    if (cur) {
      const c = cur as { q: string; a: string[] };
      c.a.push(c.a.every((l) => !l.trim()) ? stripAnswerPrefix(raw) : raw);
    } else lead.push(raw);
  }
  push();
  return { lead: lead.join("\n").trim(), faqs: faqs.filter((f) => f.answer) };
}

const faqKey = (q: string) => q.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

export function mergeFaqs(...lists: (Faq[] | null | undefined)[]): Faq[] {
  const seen = new Set<string>();
  const out: Faq[] = [];
  for (const list of lists) {
    for (const f of list || []) {
      if (!f?.question || !f?.answer) continue;
      const k = faqKey(f.question);
      if (!k || seen.has(k)) continue;
      seen.add(k);
      out.push({ question: f.question.trim(), answer: f.answer.trim() });
    }
  }
  return out;
}

// ─── Whole article ────────────────────────────────────────────────────────

export function splitArticle(content: string): SplitArticle {
  const lines = normalizeNewlines(content).split("\n");
  const chunks: { title: string | null; lines: string[] }[] = [{ title: null, lines: [] }];
  let inFence = false;
  for (const line of lines) {
    if (FENCE_RE.test(line)) inFence = !inFence;
    const m = !inFence && line.match(/^##\s+(.+)$/);
    if (m) chunks.push({ title: m[1].replace(/\s+#+\s*$/, "").trim(), lines: [] });
    else chunks[chunks.length - 1].lines.push(line);
  }

  const allocId = idAllocator();
  const intro = chunks[0].lines.join("\n").trim();
  const introBlocks = parseBlocks(intro, allocId);
  let quickAnswer: QuickAnswer | null = null;
  const sections: Section[] = [];
  const faqs: Faq[] = [];
  let faqTitle = "";
  let faqLead = "";
  let faqId = "";

  for (const chunk of chunks.slice(1)) {
    const title = chunk.title as string;
    const body = chunk.lines.join("\n").trim();
    if (!quickAnswer && QUICK_ANSWER_RE.test(title)) {
      quickAnswer = { id: allocId("quick-answer"), title: quickAnswerTitle(title), ...quickAnswerParts(body) };
      continue;
    }
    if (FAQ_RE.test(title)) {
      const parsed = parseFaqs(body);
      if (parsed.faqs.length) {
        if (!faqId) {
          faqId = allocId("faqs");
          faqTitle = stripMarkdown(title);
          faqLead = parsed.lead;
        }
        faqs.push(...parsed.faqs);
        continue;
      }
    }
    const id = allocId(slugifyHeading(title));
    sections.push({ id, title: stripMarkdown(title), body, blocks: parseBlocks(body, allocId) });
  }

  return { intro, introBlocks, quickAnswer, sections, faqs: mergeFaqs(faqs), faqTitle, faqLead, faqId };
}

// ─── Plain text ───────────────────────────────────────────────────────────

export function stripMarkdown(md: unknown): string {
  return normalizeNewlines(md)
    .replace(/```[a-z]*\n?/gi, "")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .split("\n")
    .filter((l) => !SEP_RE.test(l) && !HR_RE.test(l.trim()))
    .map((l) =>
      l
        .replace(/^\s*#{1,6}\s+/, "")
        .replace(/^\s*>\s?/, "")
        .replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "")
        .replace(/\\\|/g, "\u0000")
        .replace(/\s*\|\s*/g, " ")
        .replace(/\u0000/g, "|")
    )
    .join("\n")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*([^*\s](?:[^*]*[^*\s])?)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
