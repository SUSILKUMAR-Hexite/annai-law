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
  BookOpen,
  Scale,
  ShieldCheck,
  Building,
  Globe2,
  FileText,
  Users,
  ChevronRight,
  Database,
  Award,
  Info
} from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

export default function ResearchPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullAcademics = useCmsData<any>("academics");
  const data = fullAcademics?.research || {};

  const defaultResearchAreas = [
    {
      title: "Constitutional Law & Human Rights",
      badge: "Core Doctrinal Thrust",
      description:
        "Critical inquiry into constitutional federalism, judicial review benchmarks, fundamental rights protection, and landmark Supreme Court constitutional bench jurisprudence.",
      topics: [
        "Fundamental Rights & Civil Liberties",
        "Judicial Review & Constitutionalism",
        "Federal Relations & Statutory Powers"
      ]
    },
    {
      title: "Criminal Justice Reform & Forensics",
      badge: "Procedural & Penal Studies",
      description:
        "Analysis of modern criminal justice mechanisms, evidentiary standards under new criminal statutes, forensic crime investigation, and criminal appellate advocacy.",
      topics: [
        "Bharatiya Nyaya Sanhita (BNS) Transition",
        "Forensic Science & Electronic Evidence",
        "Victimology & Bail Jurisprudence"
      ]
    },
    {
      title: "Corporate Law, IPR & Cyber Regulations",
      badge: "Commercial & Tech Law",
      description:
        "Interdisciplinary research covering corporate governance, patent & trademark prosecution, digital data privacy frameworks, and algorithmic liability in fintech.",
      topics: [
        "Intellectual Property Commercialization",
        "Data Protection & IT Act Compliance",
        "Corporate Mergers & Regulatory Filings"
      ]
    },
    {
      title: "Environmental Jurisprudence & Agrarian Laws",
      badge: "Delta & Ecological Studies",
      description:
        "Focused research on the Cauvery delta agro-ecology, water sharing legalities, National Green Tribunal precedents, and sustainable environmental rights.",
      topics: [
        "Delta Water Rights & Inter-State Treaties",
        "National Green Tribunal (NGT) Jurisprudence",
        "Sustainable Agricultural Land Tenures"
      ]
    },
    {
      title: "Alternative Dispute Resolution (ADR)",
      badge: "Commercial & Private Justice",
      description:
        "Empirical study of institutional mediation protocols, domestic & international commercial arbitration awards, and court-annexed conciliation mechanisms.",
      topics: [
        "Arbitration & Conciliation Act Protocols",
        "Commercial Mediation Case Studies",
        "Cross-Border Dispute Resolution"
      ]
    },
    {
      title: "Clinical Legal Aid & Social Access to Justice",
      badge: "Grassroots Socio-Legal",
      description:
        "Action-oriented research documenting rural legal illiteracy, pro-bono aid effectiveness, consumer protection enforcement, and sub-district court accessibility.",
      topics: [
        "Rural Rights Awareness Field Surveys",
        "Legal Aid Clinic Impact Assessments",
        "Marginalized Group Advocacy Studies"
      ]
    }
  ];

  const defaultResearchPillars = [
    {
      title: "Student Law Review & Editorial Board",
      desc: "Peer-reviewed platform encouraging law students to author doctrinal case notes, legislative analyses, and jurisprudential essays under senior faculty editorial guidance."
    },
    {
      title: "Faculty Mentorship & Dissertations",
      desc: "One-on-one academic supervision for final-year research dissertations, empirical courtroom case studies, and national conference paper presentations."
    },
    {
      title: "SCC Online & Digital Law Repositories",
      desc: "Full institutional subscriptions to premier digital repositories including SCC Online, Manupatra, and national law commission reports for scholarly research."
    },
    {
      title: "Interdisciplinary Research Seminars",
      desc: "Regular symposiums bringing together legal academicians, judicial officers, and social scientists to analyze emerging legislative and constitutional trends."
    }
  ];

  const researchAreas =
    data.thrustAreas && Array.isArray(data.thrustAreas) && data.thrustAreas.length > 0
      ? data.thrustAreas
      : defaultResearchAreas;

  const researchPillars =
    data.researchPillars && Array.isArray(data.researchPillars) && data.researchPillars.length > 0
      ? data.researchPillars
      : defaultResearchPillars;

  const areaIcons = [Scale, ShieldCheck, Building, Globe2, Users, Award];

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
        category="Academic Excellence"
        title={data.title || "Legal Research & Scholarly Studies"}
        subtitle={
          data.subtitle ||
          "Advancing constitutional jurisprudence, socio-legal inquiry, trial advocacy doctrine, and statutory policy analysis."
        }
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* 1. RESEARCH PHILOSOPHY CARD */}
          <div className="bg-white p-8 sm:p-12 rounded-2xl sm:rounded-3xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                {data.overviewEyebrow || "Scholarly Inquiry & Jurisprudential Rigor"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                {data.overviewHeading || "Center for Socio-Legal Research & Academic Inquiries"}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {data.content ||
                "At Annai College of Law, legal education extends far beyond rote statutory memorization. Through the Center for Socio-Legal Research, our students and faculty engage in rigorous academic inquiries, empirical surveys, and doctrinal analyses that scrutinize the intersection of law, justice, technology, and constitutional morality."}
            </p>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {data.contentSecondary ||
                "Equipped with comprehensive digital repositories, dedicated research faculty, and active moot court research cells, the college fosters an intellectual environment where future advocates learn to dissect judicial precedents and contribute original scholarly insights."}
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#E5E0D8]">
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8]">
                <span className="text-2xl font-bold font-serif text-[#C5A059] block">
                  {data.stat1Value || "100%"}
                </span>
                <span className="text-xs font-semibold text-[#1B315B]">
                  {data.stat1Label || "Faculty-Guided Dissertation Support"}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8]">
                <span className="text-2xl font-bold font-serif text-[#C5A059] block">
                  {data.stat2Value || "50,000+"}
                </span>
                <span className="text-xs font-semibold text-[#1B315B]">
                  {data.stat2Label || "Digital Judicial Precedents & Reports"}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8]">
                <span className="text-2xl font-bold font-serif text-[#C5A059] block">
                  {data.stat3Value || "National"}
                </span>
                <span className="text-xs font-semibold text-[#1B315B]">
                  {data.stat3Label || "Conference Presentation Avenues"}
                </span>
              </div>
            </div>
          </div>

          {/* 2. CORE RESEARCH THRUST AREAS */}
          <div className="space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="flex items-center justify-center gap-3">
                <div className="h-[1px] w-12 sm:w-20 bg-[#C5A059]" />
                <div className="w-2 h-2 rounded-full bg-[#C5A059]" />
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#1B315B]">
                  {data.thrustHeading || "RESEARCH THRUST AREAS"}
                </h3>
                <div className="w-2 h-2 rounded-full bg-[#C5A059]" />
                <div className="h-[1px] w-12 sm:w-20 bg-[#C5A059]" />
              </div>
              <h4 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                {data.thrustTitle || "Interdisciplinary Legal Domains & Specialized Research"}
              </h4>
              <p className="text-xs sm:text-sm text-[#64748B]">
                {data.thrustSubtitle ||
                  "Focus areas combining classic doctrinal jurisprudence with modern socioeconomic and technological challenges."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {researchAreas.map((area: any, idx: number) => {
                const Icon = areaIcons[idx % areaIcons.length];
                const rawTopics = area.topics || [];
                const topicsList: string[] = Array.isArray(rawTopics)
                  ? rawTopics
                  : typeof rawTopics === "string"
                  ? rawTopics.split(",").map((s: string) => s.trim()).filter(Boolean)
                  : [];

                return (
                  <div
                    key={idx}
                    className="bg-white p-7 sm:p-8 rounded-2xl border border-[#E5E0D8] shadow-sm hover:border-[#C5A059] hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-5 group"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-14 h-14 rounded-xl bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition shadow-sm">
                          <Icon className="w-7 h-7" />
                        </div>
                        {area.badge && (
                          <span className="text-[11px] font-bold text-[#64748B] bg-[#FAF8F5] px-2.5 py-1 rounded-md border border-[#E5E0D8]">
                            {area.badge}
                          </span>
                        )}
                      </div>

                      <h4 className="text-lg sm:text-xl font-bold font-serif text-[#1B315B] leading-snug">
                        {area.title}
                      </h4>

                      <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                        {area.description}
                      </p>
                    </div>

                    {topicsList.length > 0 && (
                      <div className="pt-4 border-t border-[#E5E0D8] space-y-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#1B315B] block">
                          Key Study Tracks:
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

          {/* 3. RESEARCH ECOSYSTEM PILLARS */}
          <div className="bg-[#1B315B] text-white p-8 sm:p-12 rounded-2xl sm:rounded-3xl shadow-md space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                {data.pillarsEyebrow || "Scholarly Infrastructure"}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                {data.pillarsHeading || "Institutional Research Pillars"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-200">
                {data.pillarsSubtitle ||
                  "Comprehensive support mechanisms enabling students to publish, present, and excel in legal scholarship."}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {researchPillars.map((pil: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-[#122342]/90 p-6 rounded-2xl border border-white/10 space-y-3 hover:border-[#C5A059] transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40 flex items-center justify-center font-bold text-sm">
                    0{idx + 1}
                  </div>
                  <h4 className="font-bold text-base font-serif text-white leading-snug">
                    {pil.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {pil.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 4. DIGITAL LEGAL DATABASES BANNER */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <div className="flex items-center gap-3 border-b border-[#E5E0D8] pb-4">
              <Database className="w-6 h-6 text-[#C5A059]" />
              <h3 className="text-xl font-bold font-serif text-[#1B315B]">
                {data.databasesHeading || "Subscribed Legal Databases & Judicial Archives"}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              Annai College of Law provides high-speed digital research terminals in the Law Library, offering unfettered student access to premier databases:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] text-center">
                <span className="font-bold text-sm text-[#1B315B] block">SCC Online</span>
                <span className="text-[11px] text-[#64748B]">Apex Indian Case Law</span>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] text-center">
                <span className="font-bold text-sm text-[#1B315B] block">All India Reporter</span>
                <span className="text-[11px] text-[#64748B]">Complete Privy Council to SC</span>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] text-center">
                <span className="font-bold text-sm text-[#1B315B] block">Manupatra &amp; CDJ</span>
                <span className="text-[11px] text-[#64748B]">Statutes &amp; Notifications</span>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] text-center">
                <span className="font-bold text-sm text-[#1B315B] block">Law Commission Reports</span>
                <span className="text-[11px] text-[#64748B]">Legislative Reforms Archive</span>
              </div>
            </div>
          </div>

          {/* 5. NOTICE CARD (ONLY DISPLAYS IF NON-EMPTY CMS NOTICE EXISTS) */}
          {hasValidNotice && (
            <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border-l-4 border-l-[#C5A059] border border-[#E5E0D8] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1B315B] uppercase tracking-wider">
                <Info className="w-4 h-4 text-[#C5A059]" /> Official Research Notice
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
                href="/courses"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Academic Courses</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/academics/academic-calendar"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Academic Calendar</span>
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
