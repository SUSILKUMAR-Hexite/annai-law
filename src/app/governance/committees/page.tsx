"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import GovernanceSidebar from "@/components/GovernanceSidebar";
import Link from "next/link";
import { AlertTriangle, Mail, Phone, Globe, ShieldCheck, Scale, Users } from "lucide-react";
import { DisclosureTable, RelatedPages, SectionHeading } from "@/components/DisclosureBlocks";

const PRINCIPAL = "Prof. Dr. P. Sangili Kannan, M.A., M.Phil., M.L., Ph.D. (Law - ID)";

const ANTI_RAGGING = [
  ["1", PRINCIPAL, "Chairperson", "Principal, Annai College of Law"],
  ["2", "Ms. Aiswarya Santosh", "Convenor", "Assistant Professor in Law"],
  ["3", "Mrs. K. Ariffa", "Member", "Associate Professor in Law"],
];

const ICC = [
  ["1", "Dr. P. Renupriya", "Presiding Officer", "Assistant Professor (Sociology)"],
  ["2", "Ms. R. Rethiga", "Faculty Member", "Assistant Professor in Law"],
];

const SGRC = [
  ["1", PRINCIPAL, "Chairperson", "Principal, Annai College of Law"],
  ["2", "Mrs. Krishnaveni K", "Member Secretary", "Associate Professor in Law"],
  ["3", "Ms. Menma Merlin Alexander", "Member", "Assistant Professor in Law"],
];

const OTHER: { name: string; mandate: string; incharge: string[] }[] = [
  {
    name: "SC / ST & Equal Opportunity Cell",
    mandate:
      "Protects the rights of SC/ST/OBC/Minority and Differently-Abled students; monitors scholarship disbursal and prevents caste-based discrimination.",
    incharge: ["Dr. P. Renupriya", "Dr. Arul Kumaran R. O."],
  },
  {
    name: "Anti-Drug & Narcotics Prevention Club",
    mandate:
      "Conducts awareness drives and monitors campus to maintain a 100% tobacco, alcohol, and drug-free environment.",
    incharge: ["Mrs. P. Backiyalakshmi", "Mr. S. Muthu"],
  },
  {
    name: "Disciplinary & Attendance Committee",
    mandate: "Monitors student dress code, regularity, classroom discipline, and examination eligibility.",
    incharge: ["Ms. Aiswarya Santosh", "Dr. G. Indira"],
  },
  {
    name: "Moot Court & Legal Aid Committee",
    mandate: "Governs clinical competitions, court visits, and pro bono legal literacy camps.",
    incharge: ["Mr. Gajendhra K", "Mr. S. Varun Sriram", "Mrs. P. Backiyalakshmi"],
  },
];

const MEMBER_HEADERS = (role: string) => ["S.No.", "Name of the Member", role, "Designation"];

export default function CommitteesPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Governance"
        title="Statutory Committees"
        subtitle="Anti-Ragging, Internal Complaints (POSH) and Students Grievance Redressal Committees, and other institutional committees."
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-[270px_minmax(0,1fr)]">
          <GovernanceSidebar />
          <div className="min-w-0 space-y-12">

          {/* Anti-Ragging */}
          <div className="space-y-5">
            <SectionHeading id="anti-ragging">Anti-Ragging Committee & Anti-Ragging Squad</SectionHeading>
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 flex gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <p className="text-sm text-rose-900 leading-relaxed">
                <span className="font-bold">Zero-Tolerance Policy:</span> Ragging in any form inside or outside the
                campus is a cognizable, non-bailable criminal offence under the Tamil Nadu Prohibition of Ragging Act,
                1997 and the UGC Regulations on Curbing the Menace of Ragging in Higher Educational Institutions, 2009.
                Punishments include immediate suspension, expulsion from the college, debarment from admission to any
                institution, and registration of an FIR with the local police.
              </p>
            </div>
            <div className="bg-[#1B315B] text-white rounded-xl p-5 space-y-3">
              <p className="font-bold text-[#C5A059] text-xs uppercase tracking-wider">National Anti-Ragging Helpline</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <a href="tel:18001805522" className="flex items-center gap-2 hover:text-[#C5A059]">
                  <Phone className="w-4 h-4 text-[#C5A059]" /> 1800-180-5522 <span className="text-white/60">(24x7 Toll-Free)</span>
                </a>
                <a href="mailto:helpline@antiragging.in" className="flex items-center gap-2 hover:text-[#C5A059]">
                  <Mail className="w-4 h-4 text-[#C5A059]" /> helpline@antiragging.in
                </a>
                <a
                  href="https://www.antiragging.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#C5A059]"
                >
                  <Globe className="w-4 h-4 text-[#C5A059]" /> www.antiragging.in
                </a>
              </div>
            </div>
            <DisclosureTable headers={MEMBER_HEADERS("Position in Committee")} rows={ANTI_RAGGING} firstColBold={false} />
          </div>

          {/* ICC */}
          <div className="space-y-5">
            <SectionHeading id="icc">Internal Complaints Committee (ICC) / Prevention of Sexual Harassment (POSH) Committee</SectionHeading>
            <div className="flex gap-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0 mt-1" />
              <p>
                Constituted under the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal)
                Act, 2013 (POSH Act) and the UGC (Prevention, Prohibition and Redressal of Sexual Harassment of Women
                Employees and Students in Higher Educational Institutions) Regulations, 2015, the ICC ensures a safe,
                dignified environment for all women students, faculty, and staff.
              </p>
            </div>
            <DisclosureTable headers={["S.No.", "Name of the Member", "Role in ICC", "Designation / Affiliation"]} rows={ICC} firstColBold={false} />
          </div>

          {/* SGRC */}
          <div className="space-y-5">
            <SectionHeading id="sgrc">Students Grievance Redressal Committee (SGRC)</SectionHeading>
            <div className="flex gap-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              <Scale className="w-5 h-5 text-[#C5A059] shrink-0 mt-1" />
              <p>
                Constituted in accordance with the UGC (Redressal of Grievances of Students) Regulations, 2023, the SGRC
                addresses academic, administrative, infrastructural, and examination-related grievances of students
                within a strict 15-working-day resolution window.
              </p>
            </div>
            <DisclosureTable headers={MEMBER_HEADERS("Position in SGRC")} rows={SGRC} firstColBold={false} />
            <div className="bg-[#1B315B] text-white rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-bold font-serif text-lg">Have a grievance?</p>
                <p className="text-sm text-white/80">Submit it online. It goes straight to the committee that handles it.</p>
              </div>
              <Link
                href="/governance/student-grievance"
                className="bg-[#C5A059] hover:bg-[#B08D48] text-[#1B315B] font-bold text-sm rounded-lg px-5 py-2.5 transition"
              >
                Submit a grievance
              </Link>
            </div>
          </div>

          {/* Other committees */}
          <div className="space-y-5">
            <SectionHeading id="other">Other Active Institutional Committees</SectionHeading>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {OTHER.map((c) => (
                <div key={c.name} className="bg-white border border-[#E5E0D8] rounded-xl p-5 space-y-3 shadow-sm hover:border-[#C5A059] transition">
                  <p className="font-bold font-serif text-lg flex items-start gap-2">
                    <Users className="w-5 h-5 text-[#C5A059] shrink-0 mt-1" /> {c.name}
                  </p>
                  <p className="text-sm text-[#475569] leading-relaxed">{c.mandate}</p>
                  <div className="pt-2 border-t border-[#E5E0D8]">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#C5A059] mb-1">Faculty In-Charge</p>
                    <p className="text-sm font-semibold text-[#1B315B]">{c.incharge.join(", ")}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <RelatedPages
            links={[
              { href: "/public-information/rti", label: "RTI & Public Information" },
              { href: "/academics/examinations", label: "Examinations & Results" },
              { href: "/about/faculty", label: "Faculty Profiles" },
            ]}
          />
          </div>
        </div>
      </section>

      <Footer onOpenApplyModal={() => setIsApplyModalOpen(true)} />
      <ApplyModal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} />
      <SearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
      <FloatingActionButtons onOpenApplyModal={() => setIsApplyModalOpen(true)} />
    </div>
  );
}
