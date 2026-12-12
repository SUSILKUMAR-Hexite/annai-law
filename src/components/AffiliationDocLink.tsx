import { FileText } from "lucide-react";

/** Official approval documents, opened in the browser's PDF viewer. */
export const AFFILIATION_DOC = "/docs/tndalu-temporary-affiliation-2026-2028.pdf";
export const BCI_DOC = "/docs/bci-approval-2026-27.pdf";

/** Covers the whole card (parent needs `relative`) so a click anywhere opens the document. */
function DocCardLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="absolute inset-0 z-10 rounded-[inherit] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
    />
  );
}

function DocPill({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-bold text-[#9A7A3A] bg-[#FFF9EC] px-3 py-1.5 rounded-lg border border-[#C5A059]/50 group-hover:bg-[#C5A059] group-hover:text-white transition ${className}`}
    >
      <FileText className="w-3.5 h-3.5" /> {text}
    </span>
  );
}

export const AffiliationCardLink = () => (
  <DocCardLink href={AFFILIATION_DOC} label="View the Tamil Nadu Dr. Ambedkar Law University affiliation certificate (PDF)" />
);
export const AffiliationDocPill = ({ className }: { className?: string }) => (
  <DocPill text="View Affiliation Certificate" className={className} />
);

export const BciCardLink = () => <DocCardLink href={BCI_DOC} label="View the Bar Council of India approval letter (PDF)" />;
export const BciDocPill = ({ className }: { className?: string }) => <DocPill text="View BCI Approval" className={className} />;
