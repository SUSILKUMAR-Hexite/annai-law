"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { CalendarClock, ExternalLink, FileSearch, GraduationCap, Percent } from "lucide-react";
import { DisclosureNotice, DisclosureTable, RelatedPages, SectionHeading } from "@/components/DisclosureBlocks";

const TNDALU_URL = "https://www.tndalu.ac.in";

const FEES: string[][] = [
  [
    "Regular Theory Paper Fee (Per Paper)",
    "5-Year B.A. LL.B. & 3-Year LL.B. Regular Papers",
    "As notified by TNDALU COE per semester (Paid online / via College Office before due date).",
  ],
  ["Arrear Paper Fee (Per Paper)", "Candidates re-appearing for failed/absent theory papers", "As per TNDALU Examination Notification."],
  ["Practical / Clinical Paper / Viva-Voce Fee", "Final Year Clinical Papers I, II, III & IV", "As prescribed by TNDALU."],
  [
    "Mark Statement, Provisional & Degree Certificate Fee",
    "All Semester Candidates / Final Semester Outgoing Batch",
    "Collected along with Regular / Final Semester Exam Registration.",
  ],
  [
    "Late Fee Penalty",
    "Applications submitted after the normal TNDALU deadline",
    "Additional penalty fee as notified by the Controller of Examinations, TNDALU.",
  ],
];

const ATTENDANCE: { band: string; status: string; action: string; tone: string }[] = [
  {
    band: "75% and Above",
    status: "Eligible (Normal Course)",
    action: "Permitted to register and download Hall Ticket for University Examinations without penalty.",
    tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    band: "66% to 74.9% (Shortage within Condonable Limit)",
    status: "Conditionally Eligible (Subject to Condonation)",
    action:
      "Student must submit a formal Condonation Application along with genuine Medical Certificate / supporting proof and pay the TNDALU Condonation Fee prior to exam registration.",
    tone: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    band: "Below 66%",
    status: "Not Eligible (Detained / Lack of Attendance)",
    action:
      "No condonation is permissible under BCI/TNDALU rules. The student is not permitted to take the End-Semester Exam and must repeat the semester.",
    tone: "bg-rose-50 text-rose-700 border-rose-200",
  },
];

export default function ExaminationsPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Academics"
        title="Examinations & Results"
        subtitle="Examination system, examination fees, condonation of attendance and TNDALU university results."
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] grow">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <DisclosureNotice item={11} requirement="Examinations, Examination Fee, Condonation, Results etc." />

          {/* Quick result / notification buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={TNDALU_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#C5A059] text-white rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:bg-[#b08d4a] transition"
            >
              <GraduationCap className="w-8 h-8 shrink-0" />
              <span className="flex-1">
                <span className="block font-bold">Check TNDALU Examination Results</span>
                <span className="block text-xs text-white/85">tndalu.ac.in · opens in a new tab</span>
              </span>
              <ExternalLink className="w-4 h-4 opacity-80 group-hover:translate-x-0.5 transition" />
            </a>
            <a
              href={TNDALU_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#1B315B] text-white rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:bg-[#13244a] transition"
            >
              <CalendarClock className="w-8 h-8 shrink-0 text-[#C5A059]" />
              <span className="flex-1">
                <span className="block font-bold">TNDALU Examination Notifications & Timetables</span>
                <span className="block text-xs text-white/70">tndalu.ac.in · opens in a new tab</span>
              </span>
              <ExternalLink className="w-4 h-4 opacity-80 group-hover:translate-x-0.5 transition" />
            </a>
          </div>

          {/* 11.1 */}
          <div className="space-y-5">
            <SectionHeading id="system">Examination System Overview (TNDALU Regulations)</SectionHeading>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              The Examination Cell at Annai College of Law coordinates all Continuous Internal Assessments (CIA) and
              End-Semester University Examinations conducted by the Controller of Examinations (COE), The Tamil Nadu
              Dr. Ambedkar Law University (TNDALU), Chennai.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-[#E5E0D8] rounded-xl p-5 space-y-2 shadow-sm">
                <p className="font-bold flex items-center gap-2">
                  <CalendarClock className="w-4 h-4 text-[#C5A059]" /> University Examination Sessions
                </p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Odd Semester Examinations are conducted in November / December; Even Semester Examinations are
                  conducted in May / June.
                </p>
              </div>
              <div className="bg-white border border-[#E5E0D8] rounded-xl p-5 space-y-2 shadow-sm">
                <p className="font-bold flex items-center gap-2">
                  <Percent className="w-4 h-4 text-[#C5A059]" /> Passing Minimum
                </p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Every paper carries 100 marks (70/75 Marks University Written Theory Exam + 30/25 Marks Continuous
                  Internal Assessment). Candidates must secure a minimum of 45% in the University External Theory Exam
                  and 45% in aggregate (Internal + External combined) to pass a subject.
                </p>
              </div>
            </div>
          </div>

          {/* 11.2 */}
          <div className="space-y-5">
            <SectionHeading id="fees">Examination Fee Structure & Registration Procedure</SectionHeading>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Examination fees are prescribed directly by The Tamil Nadu Dr. Ambedkar Law University (TNDALU) through
              official semester notifications. Students register for regular and arrear papers through the TNDALU
              Online Examination Portal / College Exam Section.
            </p>
            <DisclosureTable headers={["Fee Component", "Applicable Category", "Mode of Payment & Schedule"]} rows={FEES} />
          </div>

          {/* 11.3 */}
          <div className="space-y-5">
            <SectionHeading id="condonation">Attendance Requirements & Condonation of Shortage of Attendance</SectionHeading>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              In strict compliance with Bar Council of India Rules and TNDALU Academic Regulations, attendance is
              compulsory for all lecture, tutorial, and moot court classes:
            </p>
            <DisclosureTable
              headers={["Attendance Percentage", "Eligibility Status for TNDALU University Examination", "Action / Condonation Procedure"]}
              rows={ATTENDANCE.map((a) => [
                a.band,
                <span key="s" className={`inline-block text-xs font-bold px-2.5 py-1 rounded border ${a.tone}`}>
                  {a.status}
                </span>,
                a.action,
              ])}
            />
          </div>

          {/* 11.4 */}
          <div className="space-y-5">
            <SectionHeading id="results">Publication of Results, Revaluation & Retotalling</SectionHeading>
            <div className="space-y-4">
              <div className="bg-white border border-[#E5E0D8] rounded-xl p-5 flex gap-4 shadow-sm">
                <GraduationCap className="w-6 h-6 text-[#C5A059] shrink-0" />
                <div className="space-y-1">
                  <p className="font-bold">University Results Portal</p>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    End-semester examination results are published online by The Tamil Nadu Dr. Ambedkar Law
                    University on its official portal (
                    <a href={TNDALU_URL} target="_blank" rel="noopener noreferrer" className="text-[#1B315B] font-semibold underline decoration-[#C5A059] underline-offset-2">
                      https://www.tndalu.ac.in
                    </a>
                    ).
                  </p>
                </div>
              </div>
              <div className="bg-white border border-[#E5E0D8] rounded-xl p-5 flex gap-4 shadow-sm">
                <FileSearch className="w-6 h-6 text-[#C5A059] shrink-0" />
                <div className="space-y-1">
                  <p className="font-bold">Photocopy, Retotalling & Revaluation</p>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    Within the stipulated days of result publication, students may apply through the College
                    Examination Cell for Photocopy of Answer Scripts, Retotalling, or Revaluation by paying the
                    prescribed TNDALU fee per paper.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <RelatedPages
            links={[
              { href: "/academics/academic-calendar", label: "Academic Calendar" },
              { href: "/governance/committees", label: "Statutory Committees" },
              { href: "/courses", label: "Courses" },
            ]}
          />
        </div>
      </section>

      <Footer onOpenApplyModal={() => setIsApplyModalOpen(true)} />
      <ApplyModal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} />
      <SearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
      <FloatingActionButtons onOpenApplyModal={() => setIsApplyModalOpen(true)} />
    </div>
  );
}
