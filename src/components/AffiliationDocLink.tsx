import { FileText } from "lucide-react";

/** The TNDALU affiliation order + certificate, opened in the browser's PDF viewer. */
export const AFFILIATION_DOC = "/docs/tndalu-temporary-affiliation-2026-2028.pdf";

/** Covers the whole card (parent needs `relative`) so a click anywhere opens the document. */
export function AffiliationCardLink() {
  return (
    <a
      href={AFFILIATION_DOC}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View the Tamil Nadu Dr. Ambedkar Law University affiliation certificate (PDF)"
      className="absolute inset-0 z-10 rounded-[inherit] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
    />
  );
}

export function AffiliationDocPill({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-bold text-[#9A7A3A] bg-[#FFF9EC] px-3 py-1.5 rounded-lg border border-[#C5A059]/50 group-hover:bg-[#C5A059] group-hover:text-white transition ${className}`}
    >
      <FileText className="w-3.5 h-3.5" /> View Affiliation Certificate
    </span>
  );
}
