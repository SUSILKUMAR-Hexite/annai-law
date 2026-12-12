"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

const COMMITTEES_PATH = "/governance/committees";

/** Sections of the Statutory Committees page, in page order. */
const SECTIONS = [
  { id: "anti-ragging", label: "Anti-Ragging Committee & Squad" },
  { id: "icc", label: "Internal Complaints Committee (ICC / POSH)" },
  { id: "sgrc", label: "Students Grievance Redressal Committee" },
  { id: "other", label: "Other Institutional Committees" },
];

const GRIEVANCE_PATH = "/governance/student-grievance";

/** "In this section" side navigation for the governance pages. */
export default function GovernanceSidebar() {
  const pathname = usePathname();
  const onCommittees = pathname === COMMITTEES_PATH;
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);

  // Scroll-spy: highlight the section currently in view.
  useEffect(() => {
    if (!onCommittees) return;
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (els.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-120px 0px -55% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onCommittees]);

  const items = [
    ...SECTIONS.map((s) => ({
      key: s.id,
      href: `${COMMITTEES_PATH}#${s.id}`,
      label: s.label,
      active: onCommittees && activeId === s.id,
    })),
    {
      key: "student-grievance",
      href: GRIEVANCE_PATH,
      label: "Submit a Grievance",
      active: pathname === GRIEVANCE_PATH,
    },
  ];

  return (
    <aside className="lg:sticky lg:top-28 self-start bg-white rounded-2xl border border-[#E5E0D8] shadow-sm overflow-hidden">
      <div className="bg-[#1B315B] px-5 py-5 border-b-2 border-[#C5A059]">
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">On this page</p>
        <p className="text-xl font-bold font-serif text-white">Statutory Committees</p>
      </div>
      <nav className="py-2">
        {items.map((l) => (
          <Link
            key={l.key}
            href={l.href}
            onClick={() => onCommittees && l.href.includes("#") && setActiveId(l.key)}
            aria-current={l.active ? "location" : undefined}
            className={`flex items-center justify-between gap-2 px-5 py-2.5 text-sm transition border-l-4 ${
              l.active
                ? "border-[#C5A059] bg-[#FFF9EC] font-bold text-[#1B315B]"
                : "border-transparent text-[#475569] hover:text-[#1B315B] hover:bg-[#FAF8F5]"
            }`}
          >
            {l.label}
            {l.active && <ChevronRight className="w-4 h-4 shrink-0 text-[#1B315B]" />}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
