/**
 * Renders parsed article Markdown (see lib/blog/sections.ts) as React elements.
 * No HTML from content is ever injected.
 */
import React from "react";
import { parseBlocks, parseInline, type Block, type Inline } from "@/lib/blog/sections";

function isExternal(href: string) {
  return /^(https?:)?\/\//i.test(href) && !href.includes("annaicollegeoflaw");
}

export function Inlines({ text }: { text: string }) {
  return <>{renderInline(parseInline(text))}</>;
}

function renderInline(nodes: Inline[]): React.ReactNode[] {
  return nodes.map((n, i) => {
    switch (n.t) {
      case "text":
        return <React.Fragment key={i}>{n.v}</React.Fragment>;
      case "code":
        return (
          <code key={i} className="px-1.5 py-0.5 rounded bg-[#F1EEE6] text-[0.9em] font-mono text-[#1B315B]">
            {n.v}
          </code>
        );
      case "b":
        return (
          <strong key={i} className="font-bold text-[#1B315B]">
            {renderInline(n.c)}
          </strong>
        );
      case "i":
        return <em key={i}>{renderInline(n.c)}</em>;
      case "a": {
        const ext = isExternal(n.href);
        return (
          <a
            key={i}
            href={n.href}
            className="text-[#9A7A3A] font-semibold underline underline-offset-2 hover:text-[#1B315B]"
            {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {renderInline(n.c)}
          </a>
        );
      }
    }
  });
}

export function DataTable({ headers, rows, highlightFirst = false }: { headers: string[]; rows: string[][]; highlightFirst?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-[#E5E0D8] my-6">
      <table className="min-w-full text-sm">
        {headers.some(Boolean) && (
          <thead className="bg-[#1B315B] text-white">
            <tr>
              {headers.map((h, i) => (
                <th key={i} className="px-4 py-3 text-left font-semibold whitespace-nowrap">
                  <Inlines text={h} />
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className={ri % 2 ? "bg-[#FAF8F5]" : "bg-white"}>
              {r.map((c, ci) => (
                <td
                  key={ci}
                  className={`px-4 py-3 align-top border-t border-[#E5E0D8] ${
                    highlightFirst && ci === 0 ? "font-semibold text-[#1B315B] bg-[#F8F6F0]" : "text-[#475569]"
                  }`}
                >
                  <Inlines text={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i} className="text-[#334155] leading-relaxed text-[16px] my-4">
                <Inlines text={b.text} />
              </p>
            );
          case "h3":
            return (
              <h3 key={i} id={b.id} className="scroll-mt-28 text-xl font-bold text-[#1B315B] mt-8 mb-3">
                <Inlines text={b.text} />
              </h3>
            );
          case "h4":
            return (
              <h4 key={i} id={b.id} className="scroll-mt-28 text-lg font-semibold text-[#1B315B] mt-6 mb-2">
                <Inlines text={b.text} />
              </h4>
            );
          case "ul":
            return (
              <ul key={i} className="my-4 space-y-2">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-3 text-[#334155] leading-relaxed">
                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#C5A059] shrink-0" />
                    <span>
                      <Inlines text={it} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="my-4 space-y-3">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-3 text-[#334155] leading-relaxed">
                    <span className="w-7 h-7 rounded-full bg-[#1B315B] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {j + 1}
                    </span>
                    <span className="pt-0.5">
                      <Inlines text={it} />
                    </span>
                  </li>
                ))}
              </ol>
            );
          case "quote":
            return (
              <blockquote key={i} className="my-6 border-l-4 border-[#C5A059] bg-[#FAF8F5] rounded-r-xl px-5 py-4 text-[#1B315B]">
                {b.text.split("\n").map((l, j) => (
                  <p key={j} className={j ? "mt-2" : ""}>
                    <Inlines text={l} />
                  </p>
                ))}
              </blockquote>
            );
          case "hr":
            return <hr key={i} className="my-8 border-[#E5E0D8]" />;
          case "img":
            return (
              <figure key={i} className="my-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.src} alt={b.alt} loading="lazy" className="w-full rounded-xl border border-[#E5E0D8]" />
                {b.alt && <figcaption className="text-xs text-[#64748B] mt-2 text-center">{b.alt}</figcaption>}
              </figure>
            );
          case "table":
            return <DataTable key={i} headers={b.headers} rows={b.rows} />;
          case "code":
            return (
              <pre key={i} className="my-4 overflow-x-auto rounded-xl bg-[#0F1B33] text-slate-100 p-4 text-sm">
                <code>{b.text}</code>
              </pre>
            );
        }
      })}
    </>
  );
}

export function Markdown({ text }: { text: string }) {
  return <Blocks blocks={parseBlocks(text)} />;
}
