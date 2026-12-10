import React from "react";
import Link from "next/link";
import { ChevronRight, FileText } from "lucide-react";

/** Shared building blocks for the TNDALU website-disclosure pages. */

export const TNDALU_CIRCULAR_REF = "C.No.3989/Regr/Acad/A4/2026";

export function DisclosureNotice({ item, requirement }: { item: number; requirement: string }) {
  return (
    <div className="bg-[#1B315B] text-white rounded-2xl p-5 sm:p-6 flex gap-4 items-start shadow-sm">
      <FileText className="w-6 h-6 text-[#C5A059] shrink-0 mt-0.5" />
      <div className="space-y-1 text-xs sm:text-sm">
        <p className="font-bold text-[#C5A059] uppercase tracking-wider text-[11px]">
          TNDALU Website Disclosure Mandate — Item [{item}]
        </p>
        <p className="text-white/85 leading-relaxed">
          <span className="font-semibold text-white">Requirement:</span> {requirement}
        </p>
        <p className="text-white/60 text-[11px]">Circular Ref: {TNDALU_CIRCULAR_REF}</p>
      </div>
    </div>
  );
}

export function SectionHeading({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="text-xl sm:text-2xl font-bold font-serif text-[#1B315B] border-b-2 border-[#C5A059]/60 pb-2 scroll-mt-28"
    >
      {children}
    </h2>
  );
}

/**
 * A table on wide screens; stacked cards on phones so long cells stay readable.
 * Cells may be strings or React nodes.
 */
export function DisclosureTable({
  headers,
  rows,
  firstColBold = true,
}: {
  headers: string[];
  rows: React.ReactNode[][];
  firstColBold?: boolean;
}) {
  return (
    <>
      <div className="hidden md:block overflow-hidden rounded-xl border border-[#E5E0D8] bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-[#1B315B] text-white">
            <tr>
              {headers.map((h) => (
                <th key={h} className="text-left font-semibold px-4 py-3 text-xs uppercase tracking-wide">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r} className={r % 2 ? "bg-[#FAF8F5]" : "bg-white"}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={`px-4 py-3 align-top border-t border-[#E5E0D8] leading-relaxed ${
                      c === 0 && firstColBold ? "font-semibold text-[#1B315B]" : "text-[#475569]"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden space-y-3">
        {rows.map((row, r) => (
          <div key={r} className="bg-white rounded-xl border border-[#E5E0D8] p-4 space-y-2 shadow-sm">
            {row.map((cell, c) => (
              <div key={c}>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#C5A059]">{headers[c]}</p>
                <div className={`text-sm ${c === 0 && firstColBold ? "font-semibold text-[#1B315B]" : "text-[#475569]"}`}>
                  {cell}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

export function RelatedPages({ links }: { links: { href: string; label: string }[] }) {
  return (
    <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
      <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">Related pages</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
          >
            <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">{l.label}</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </Link>
        ))}
      </div>
    </div>
  );
}
