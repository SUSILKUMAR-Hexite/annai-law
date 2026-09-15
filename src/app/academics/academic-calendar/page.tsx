"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import {
  Calendar,
  Clock,
  BookOpen,
  Award,
  CheckCircle2,
  ChevronRight,
  Info,
  Scale,
  Building,
  GraduationCap
} from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

export default function AcademicCalendarPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullAcademics = useCmsData<any>("academics");
  const data = fullAcademics?.academicCalendar || {};

  const defaultOddSemesterEvents = [
    {
      month: "July",
      phase: "Phase 01",
      title: "Academic Term Reopening & Orientation",
      items: [
        "Commencement of regular lecture classes for 5-Year B.A.LL.B. and 3-Year LL.B.",
        "Orientation programme on university regulations, library databases & moot courts",
        "Allotment of academic advisors and student mentors"
      ]
    },
    {
      month: "August – September",
      phase: "Phase 02",
      title: "Clinical Legal Training & Continuous Assessment I",
      items: [
        "Commencement of clinical legal aid training and moot court problem distributions",
        "Conduct of Continuous Internal Assessment (CIA Test – I)",
        "Faculty research colloquium and guest judicial guest lecture series"
      ]
    },
    {
      month: "October",
      phase: "Phase 03",
      title: "Continuous Assessment II & National Moot Week",
      items: [
        "Conduct of Continuous Internal Assessment (CIA Test – II)",
        "Annual Intra-College Moot Court Competition and client counseling simulations",
        "Last date for submission of internal course assignment records"
      ]
    },
    {
      month: "November – December",
      phase: "Phase 04",
      title: "Model Exams & TNDALU University Examinations",
      items: [
        "Conduct of Model Courtroom Practical Examination & Practical Record Evaluation",
        "Commencement of TNDALU End-Semester Theory Examinations",
        "Winter Judicial Chamber Attachment & Trial Court Internship Break"
      ]
    }
  ];

  const defaultEvenSemesterEvents = [
    {
      month: "January",
      phase: "Phase 01",
      title: "Even Semester Resumption & Clinical Outreach",
      items: [
        "Commencement of even semester classroom instructional sessions",
        "Submission of Winter Court Internship diaries & advocate verification certificates",
        "National Constitution Law seminar & student research paper presentations"
      ]
    },
    {
      month: "February – March",
      phase: "Phase 02",
      title: "Continuous Assessment & Village Legal Aid Camp",
      items: [
        "Conduct of Continuous Internal Assessment (CIA Test – I)",
        "Organizing rural legal literacy awareness camps in Thanjavur delta villages",
        "Alternative Dispute Resolution (ADR) simulation and mediation workshops"
      ]
    },
    {
      month: "April",
      phase: "Phase 03",
      title: "Sports & Cultural Fest, CIA-II & Practical Records",
      items: [
        "Annual College Sports Meet, Cultural Celebrations, and Law Day festivities",
        "Conduct of Continuous Internal Assessment (CIA Test – II)",
        "Verification and submission of BCI Clinical Paper practical records"
      ]
    },
    {
      month: "May – June",
      phase: "Phase 04",
      title: "University Examinations & Summer Internship",
      items: [
        "TNDALU Annual & Even Semester Theory and Practical Examinations",
        "Publication of provisional university examination results",
        "Summer Judicial Internship with High Court Advocates, Law Firms & NGOs"
      ]
    }
  ];

  const defaultStatutoryObservances = [
    {
      date: "November 9",
      title: "National Legal Services Day",
      desc: "Commemorating the enactment of the Legal Services Authorities Act with free legal aid drives, rights awareness rallies, and community literacy camps."
    },
    {
      date: "November 26",
      title: "National Constitution Day",
      desc: "Honoring the adoption of the Constitution of India with institutional Preamble reading ceremonies, constitutional law symposia, and debate contests."
    },
    {
      date: "December 10",
      title: "International Human Rights Day",
      desc: "Marking the Universal Declaration of Human Rights with specialized panel lectures, civil liberties workshops, and student research presentations."
    },
    {
      date: "April 14",
      title: "Dr. B.R. Ambedkar Jayanti",
      desc: "Celebrating the Chief Architect of the Constitution with memorial judicial lectures and awards for academic and advocacy excellence."
    }
  ];

  const defaultAcademicNorms = [
    {
      title: "90 Instructional Days Rule",
      desc: "Strict adherence to TNDALU and Bar Council of India norms requiring a mandatory minimum of 90 actual instructional days per semester."
    },
    {
      title: "70% Minimum Attendance Mandate",
      desc: "Students must maintain at least 70% attendance in lectures and practical clinical hours to be eligible for TNDALU semester examinations."
    },
    {
      title: "Continuous Internal Assessment (CIA)",
      desc: "Internal marks computed based on two written periodic tests, seminar presentations, classroom moot arguments, and assignments."
    },
    {
      title: "Mandatory Court Internships",
      desc: "BCI-mandated internships with trial court advocates, legal aid cells, corporate legal departments, or judicial chambers during term breaks."
    }
  ];

  const oddSemesterEvents =
    data.oddSemesterEvents && Array.isArray(data.oddSemesterEvents) && data.oddSemesterEvents.length > 0
      ? data.oddSemesterEvents
      : defaultOddSemesterEvents;

  const evenSemesterEvents =
    data.evenSemesterEvents && Array.isArray(data.evenSemesterEvents) && data.evenSemesterEvents.length > 0
      ? data.evenSemesterEvents
      : defaultEvenSemesterEvents;

  const statutoryObservances =
    data.statutoryObservances && Array.isArray(data.statutoryObservances) && data.statutoryObservances.length > 0
      ? data.statutoryObservances
      : defaultStatutoryObservances;

  const academicNorms =
    data.academicNorms && Array.isArray(data.academicNorms) && data.academicNorms.length > 0
      ? data.academicNorms
      : defaultAcademicNorms;

  const hasValidNotice =
    data.notice &&
    typeof data.notice === "string" &&
    data.notice.trim() !== "" &&
    !data.notice.startsWith("[");

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Academic Schedule"
        title={data.title || "Academic Calendar & Term Roadmap"}
        subtitle={
          data.subtitle ||
          "Annual academic timeline, semester instructional days, clinical courtroom sessions, and examination schedules aligned with TNDALU & BCI norms."
        }
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* 1. REGULATORY FRAMEWORK CARD */}
          <div className="bg-white p-8 sm:p-12 rounded-2xl sm:rounded-3xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                {data.overviewEyebrow || "Statutory Academic Schedule"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                {data.overviewHeading || "Curricular Schedule Aligned with TNDALU Directives"}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {data.content ||
                "The academic schedule of Annai College of Law operates strictly in accordance with the regulatory calendar promulgated by The Tamil Nadu Dr. Ambedkar Law University (TNDALU), Chennai and the Bar Council of India (BCI)."}
            </p>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {data.contentSecondary ||
                "The academic year is organized into two rigorous semesters (Odd and Even), structured with comprehensive lecture modules, clinical advocacy drafting, intra-college mooting cycles, legal aid outreach camps, and mandatory term-end judicial internships."}
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#E5E0D8]">
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8]">
                <span className="text-2xl font-bold font-serif text-[#C5A059] block">
                  {data.stat1Value || "90 Days"}
                </span>
                <span className="text-xs font-semibold text-[#1B315B]">
                  {data.stat1Label || "Instructional Days Per Semester"}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8]">
                <span className="text-2xl font-bold font-serif text-[#C5A059] block">
                  {data.stat2Value || "2 Cycles"}
                </span>
                <span className="text-xs font-semibold text-[#1B315B]">
                  {data.stat2Label || "Continuous Internal Assessments"}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8]">
                <span className="text-2xl font-bold font-serif text-[#C5A059] block">
                  {data.stat3Value || "Mandatory"}
                </span>
                <span className="text-xs font-semibold text-[#1B315B]">
                  {data.stat3Label || "Clinical Courtroom Record Submissions"}
                </span>
              </div>
            </div>
          </div>

          {/* 2. ODD SEMESTER SCHEDULE */}
          <div className="space-y-6">
            <div className="border-b border-[#E5E0D8] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                  Term 01
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                  {data.oddSemesterHeading || "Odd Semester Schedule (July – December)"}
                </h3>
              </div>
              <span className="text-xs font-bold text-[#1B315B] bg-white px-3.5 py-1.5 rounded-lg border border-[#E5E0D8] w-fit">
                Semesters I, III, V, VII &amp; IX
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {oddSemesterEvents.map((item: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-white p-7 sm:p-8 rounded-2xl border border-[#E5E0D8] shadow-sm hover:border-[#C5A059] transition space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#C5A059] bg-[#FAF8F5] px-3 py-1 rounded-md border border-[#E5E0D8]">
                        {item.phase}
                      </span>
                      <span className="text-xs font-bold text-[#64748B]">
                        {item.month}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold font-serif text-[#1B315B]">
                      {item.title}
                    </h4>

                    <ul className="space-y-2 text-xs sm:text-sm text-[#475569] pt-1">
                      {(() => {
                        const rawItems = item.items || [];
                        const itemsList: string[] = Array.isArray(rawItems)
                          ? rawItems
                          : typeof rawItems === "string"
                          ? rawItems.split(",").map((s: string) => s.trim()).filter(Boolean)
                          : [];
                        return itemsList.map((sub, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                            <span>{sub}</span>
                          </li>
                        ));
                      })()}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. EVEN SEMESTER SCHEDULE */}
          <div className="space-y-6">
            <div className="border-b border-[#E5E0D8] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                  Term 02
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                  {data.evenSemesterHeading || "Even Semester Schedule (January – June)"}
                </h3>
              </div>
              <span className="text-xs font-bold text-[#1B315B] bg-white px-3.5 py-1.5 rounded-lg border border-[#E5E0D8] w-fit">
                Semesters II, IV, VI, VIII &amp; X
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {evenSemesterEvents.map((item: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-white p-7 sm:p-8 rounded-2xl border border-[#E5E0D8] shadow-sm hover:border-[#C5A059] transition space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#C5A059] bg-[#FAF8F5] px-3 py-1 rounded-md border border-[#E5E0D8]">
                        {item.phase}
                      </span>
                      <span className="text-xs font-bold text-[#64748B]">
                        {item.month}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold font-serif text-[#1B315B]">
                      {item.title}
                    </h4>

                    <ul className="space-y-2 text-xs sm:text-sm text-[#475569] pt-1">
                      {(() => {
                        const rawItems = item.items || [];
                        const itemsList: string[] = Array.isArray(rawItems)
                          ? rawItems
                          : typeof rawItems === "string"
                          ? rawItems.split(",").map((s: string) => s.trim()).filter(Boolean)
                          : [];
                        return itemsList.map((sub, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                            <span>{sub}</span>
                          </li>
                        ));
                      })()}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. STATUTORY OBSERVANCES & LAW COMMEMORATIONS */}
          <div className="bg-[#1B315B] text-white p-8 sm:p-12 rounded-2xl sm:rounded-3xl shadow-md space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                {data.observancesEyebrow || "National Legal Commemorations"}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                {data.observancesHeading || "Statutory Observance Days"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-200">
                {data.observancesSubtitle || "Institutional ceremonies, rights awareness drives, and judicial symposiums observed annually."}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {statutoryObservances.map((obs: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-[#122342]/90 p-6 rounded-2xl border border-white/10 space-y-3 hover:border-[#C5A059] transition"
                >
                  <span className="text-xs font-bold text-[#C5A059] bg-[#C5A059]/20 px-2.5 py-1 rounded border border-[#C5A059]/40 inline-block">
                    {obs.date}
                  </span>
                  <h4 className="font-bold text-base font-serif text-white leading-snug">
                    {obs.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {obs.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 5. ACADEMIC & ATTENDANCE NORMS */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <div className="flex items-center gap-3 border-b border-[#E5E0D8] pb-4">
              <Clock className="w-6 h-6 text-[#C5A059]" />
              <h3 className="text-xl font-bold font-serif text-[#1B315B]">
                {data.normsHeading || "Academic Attendance & Evaluation Regulations"}
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {academicNorms.map((norm: any, idx: number) => (
                <div key={idx} className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] space-y-2">
                  <h4 className="font-bold text-sm font-serif text-[#1B315B]">
                    {norm.title}
                  </h4>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {norm.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 6. NOTICE CARD (ONLY DISPLAYS IF NON-EMPTY CMS NOTICE EXISTS) */}
          {hasValidNotice && (
            <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border-l-4 border-l-[#C5A059] border border-[#E5E0D8] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1B315B] uppercase tracking-wider">
                <Info className="w-4 h-4 text-[#C5A059]" /> Official Schedule Notification
              </div>
              <p className="text-xs sm:text-sm text-[#1B315B] font-mono leading-relaxed">
                {data.notice}
              </p>
            </div>
          )}

          {/* 7. RELATED PAGES NAVIGATION */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
              Related pages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/courses"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Academic Courses</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/academics/research"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Legal Research</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/admissions/process"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Admission Process</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>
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
