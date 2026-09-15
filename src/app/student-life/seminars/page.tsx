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
  Scale,
  FileCheck2,
  Users,
  ShieldCheck,
  Award,
  ChevronRight,
  Info,
  Calendar,
  Sparkles,
  BookOpen
} from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

export default function SeminarsPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullStudentLife = useCmsData<any>("student_life");
  const data = fullStudentLife?.seminars || {};

  const defaultWorkshopStreams = [
    {
      title: "Judicial Colloquia & Distinguished Guest Lectures",
      badge: "Judicial Insights",
      description:
        "High-level interactions featuring retired Supreme Court & High Court Justices, Principal District Judges, and Senior Advocates analyzing landmark constitutional benches and judicial decorum.",
      topics: [
        "Landmark Supreme Court Precedents Review",
        "Judicial Ethics, Court Decorum & Advocacy Standards",
        "Evolving Constitutional Doctrines & Fundamental Rights"
      ]
    },
    {
      title: "Practical Trial Advocacy & Drafting Masterclasses",
      badge: "Clinical Litigation Skills",
      description:
        "Hands-on procedural drafting workshops covering criminal complaints, regular and anticipatory bail petitions, civil plaints, written statements, and writ petitions under Article 226/32.",
      topics: [
        "Criminal Bail Application Drafting & Arguments",
        "Civil Plaint, Written Statement & Interlocutory Petitions",
        "Writ Petition Drafting for High Courts & Supreme Court"
      ]
    },
    {
      title: "Alternative Dispute Resolution (ADR) & Mediation",
      badge: "Mediation & Arbitration",
      description:
        "Simulated dispute resolution workshops introducing students to commercial mediation techniques, conciliation protocols, and domestic arbitration proceedings under the Arbitration Act.",
      topics: [
        "Commercial Mediation Case Simulations",
        "Arbitral Tribunal Procedure & Award Drafting",
        "Lok Adalat Conciliation Methodologies"
      ]
    },
    {
      title: "Cyber Forensics & Digital Evidence Practicals",
      badge: "Emerging Technology Law",
      description:
        "Practical training covering the Information Technology Act, cyber forensic investigations, electronic evidence certification under the Bharatiya Sakshya Adhiniyam, and data privacy.",
      topics: [
        "Electronic Evidence Certification Protocols",
        "Cyber Fraud, Phishing & Forensic Digital Audit",
        "Digital Personal Data Protection (DPDP) Act Compliance"
      ]
    },
    {
      title: "Constitutional Law & Human Rights National Symposia",
      badge: "National Conferences",
      description:
        "Annual national academic conferences providing a premier platform for faculty and students to present research papers, debate socio-legal policies, and publish in seminar proceedings.",
      topics: [
        "Annual National Constitution Day Symposium",
        "Human Rights & Social Justice Panel Debates",
        "Peer-Reviewed Research Paper Presentations"
      ]
    }
  ];

  const defaultOutcomes = [
    {
      title: "Professional Litigation Drafting Portfolio",
      desc: "Every student builds a curated portfolio of court-ready civil, criminal, and constitutional drafts reviewed by senior advocate mentors."
    },
    {
      title: "Direct Bench & Bar Networking",
      desc: "Live interactive Q&A sessions allowing students to network directly with designated Senior Advocates, Public Prosecutors, and Jurists."
    },
    {
      title: "Certificates & Publication Opportunities",
      desc: "Participants receive official certificates of participation and opportunities to publish peer-reviewed papers in annual seminar proceeding volumes."
    },
    {
      title: "Trial Courtroom Readiness",
      desc: "Accelerated practical competence that directly bridges doctrinal classroom law with day-one courtroom advocacy and judicial competitive exams."
    }
  ];

  const workshopStreams =
    data.workshopStreams && Array.isArray(data.workshopStreams) && data.workshopStreams.length > 0
      ? data.workshopStreams
      : defaultWorkshopStreams;

  const outcomes =
    data.outcomes && Array.isArray(data.outcomes) && data.outcomes.length > 0
      ? data.outcomes
      : defaultOutcomes;

  const streamIcons = [Scale, FileCheck2, Users, ShieldCheck, Award];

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
        category={data.badge || "Student Life & Practical Training"}
        title={data.title || "Seminars, Workshops & Judicial Masterclasses"}
        subtitle={
          data.subtitle ||
          "Bridging academic jurisprudence with courtroom realities through intensive workshops, judicial guest lectures, and practical drafting masterclasses."
        }
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* 1. OVERVIEW & PEDAGOGY CARD */}
          <div className="bg-white p-8 sm:p-12 rounded-2xl sm:rounded-3xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                {data.overviewEyebrow || "Live Courtroom Perspectives"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                {data.overviewHeading || "Experiential Legal Learning Through Judicial & Academic Seminars"}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {data.content ||
                "At Annai College of Law, practical seminars and legal workshops are integrated into our core educational philosophy. We regularly invite distinguished judicial officers, senior advocates, corporate counsel, and national jurists to guide students through real-world trial dynamics, pleading drafting, and contemporary statutory developments."}
            </p>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {data.contentSecondary ||
                "These intensive sessions transform abstract legal doctrines into actionable courtroom skills, preparing students for successful careers across trial advocacy, corporate advisory, judicial competitive examinations, and civil litigation."}
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#E5E0D8]">
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8]">
                <span className="text-2xl font-bold font-serif text-[#C5A059] block">
                  {data.stat1Value || "15+"}
                </span>
                <span className="text-xs font-semibold text-[#1B315B]">
                  {data.stat1Label || "Annual Judicial Lectures & Workshops"}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8]">
                <span className="text-2xl font-bold font-serif text-[#C5A059] block">
                  {data.stat2Value || "100%"}
                </span>
                <span className="text-xs font-semibold text-[#1B315B]">
                  {data.stat2Label || "Student Hands-on Drafting Practice"}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8]">
                <span className="text-2xl font-bold font-serif text-[#C5A059] block">
                  {data.stat3Value || "National"}
                </span>
                <span className="text-xs font-semibold text-[#1B315B]">
                  {data.stat3Label || "Seminar & Conference Credentials"}
                </span>
              </div>
            </div>
          </div>

          {/* 2. SPECIALIZED WORKSHOP STREAMS */}
          <div className="space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="flex items-center justify-center gap-3">
                <div className="h-[1px] w-12 sm:w-20 bg-[#C5A059]" />
                <div className="w-2 h-2 rounded-full bg-[#C5A059]" />
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#1B315B]">
                  PRACTICAL LEARNING STREAMS
                </h3>
                <div className="w-2 h-2 rounded-full bg-[#C5A059]" />
                <div className="h-[1px] w-12 sm:w-20 bg-[#C5A059]" />
              </div>
              <h4 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                {data.streamsHeading || "Curated Seminar Tracks & Masterclasses"}
              </h4>
              <p className="text-xs sm:text-sm text-[#64748B]">
                {data.streamsSubtitle ||
                  "Specialized programs conducted throughout the academic term to build well-rounded, practice-ready advocates."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {workshopStreams.map((stream: any, idx: number) => {
                const Icon = streamIcons[idx % streamIcons.length];
                const rawTopics = stream.topics || [];
                const topicsList: string[] = Array.isArray(rawTopics)
                  ? rawTopics
                  : typeof rawTopics === "string"
                  ? rawTopics.split(",").map((s: string) => s.trim()).filter(Boolean)
                  : [];

                return (
                  <div
                    key={idx}
                    className={`bg-white p-7 sm:p-8 rounded-2xl border border-[#E5E0D8] shadow-sm hover:border-[#C5A059] hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-5 group ${
                      idx === 0 ? "lg:col-span-2" : ""
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-14 h-14 rounded-xl bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition shadow-sm">
                          <Icon className="w-7 h-7" />
                        </div>
                        {stream.badge && (
                          <span className="text-[11px] font-bold text-[#64748B] bg-[#FAF8F5] px-2.5 py-1 rounded-md border border-[#E5E0D8]">
                            {stream.badge}
                          </span>
                        )}
                      </div>

                      <h4 className="text-lg sm:text-xl font-bold font-serif text-[#1B315B] leading-snug">
                        {stream.title}
                      </h4>

                      <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                        {stream.description}
                      </p>
                    </div>

                    {topicsList.length > 0 && (
                      <div className="pt-4 border-t border-[#E5E0D8] space-y-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#1B315B] block">
                          Featured Modules:
                        </span>
                        <ul className="space-y-1.5 text-xs text-[#475569]">
                          {topicsList.map((t: string, tIdx: number) => (
                            <li key={tIdx} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-1.5 shrink-0" />
                              <span>{t}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. STUDENT PRACTICAL OUTCOMES */}
          <div className="bg-[#1B315B] text-white p-8 sm:p-12 rounded-2xl sm:rounded-3xl shadow-md space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                {data.outcomesEyebrow || "Measurable Competence"}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                {data.outcomesHeading || "Student Learning Outcomes"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-200">
                {data.outcomesSubtitle ||
                  "How our seminar and workshop series equips Annai law students with distinctive courtroom advantages."}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {outcomes.map((item: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-[#122342]/90 p-6 rounded-2xl border border-white/10 space-y-3 hover:border-[#C5A059] transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40 flex items-center justify-center font-bold text-sm">
                    0{idx + 1}
                  </div>
                  <h4 className="font-bold text-base font-serif text-white leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 4. ANNUAL WORKSHOP TIMELINE CADENCE */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <div className="flex items-center gap-3 border-b border-[#E5E0D8] pb-4">
              <Calendar className="w-6 h-6 text-[#C5A059]" />
              <h3 className="text-xl font-bold font-serif text-[#1B315B]">
                {data.cadenceHeading || "Academic Year Seminar Cadence"}
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059] block">
                  {data.term1Period || "Semester 1 (July – Oct)"}
                </span>
                <h4 className="font-bold text-sm text-[#1B315B]">
                  {data.term1Title || "Orientation & Pleading Basics"}
                </h4>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  {data.term1Desc ||
                    "Legal drafting foundation workshops, legal research database orientations, and intro to civil procedure."}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059] block">
                  {data.term2Period || "Mid-Year (Nov – Dec)"}
                </span>
                <h4 className="font-bold text-sm text-[#1B315B]">
                  {data.term2Title || "National Conference & ADR"}
                </h4>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  {data.term2Desc ||
                    "National Constitution Day symposia, paper presentations, and simulated commercial mediation clinics."}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059] block">
                  {data.term3Period || "Semester 2 (Jan – April)"}
                </span>
                <h4 className="font-bold text-sm text-[#1B315B]">
                  {data.term3Title || "Judicial Colloquia & Trial Clinics"}
                </h4>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  {data.term3Desc ||
                    "Cross-examination masterclasses, criminal trial workshops, cyber forensic seminars, and model courtroom trials."}
                </p>
              </div>
            </div>
          </div>

          {/* 5. NOTICE CARD (ONLY DISPLAYS IF NON-EMPTY CMS NOTICE EXISTS) */}
          {hasValidNotice && (
            <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border-l-4 border-l-[#C5A059] border border-[#E5E0D8] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1B315B] uppercase tracking-wider">
                <Info className="w-4 h-4 text-[#C5A059]" /> Workshop Schedule Notice
              </div>
              <p className="text-xs sm:text-sm text-[#1B315B] font-mono leading-relaxed">
                {data.notice}
              </p>
            </div>
          )}

          {/* 6. RELATED PAGES NAVIGATION */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
              Related pages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/campus/moot-court"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Moot Court Hall</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/student-life/clubs"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Clubs &amp; Committees</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/legal-aid"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Legal Aid Clinic</span>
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
