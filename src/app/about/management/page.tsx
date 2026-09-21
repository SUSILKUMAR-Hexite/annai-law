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
  Users,
  ChevronRight,
  ShieldCheck,
  Scale,
  GraduationCap,
  Building,
  FileCheck2
} from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

export default function ManagementPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullAbout = useCmsData<any>("about");
  const data = fullAbout?.management || {};

  const defaultGovernanceCommittees = [
    {
      title: "Board of Trustees & Strategic Council",
      badge: "Apex Governing Authority",
      desc: "Vested with institutional fiduciary responsibility, long-term strategic master planning, campus capital infrastructure expansion, and statutory university coordination under the Annai Educational and Charitable Trust."
    },
    {
      title: "Academic & Judicial Advisory Council",
      badge: "Curricular & Judicial Guidance",
      desc: "Comprising seasoned legal academicians, senior advocates, and judicial experts who review curricular delivery, clinical courtroom training, guest judicial seminars, and trial advocacy standards."
    },
    {
      title: "Admission & Scholarship Committee",
      badge: "Merit & Fair Access",
      desc: "Ensures strictly transparent, regulatory-compliant admission procedures for 5-Year B.A.LL.B., and 3-Year LL.B., programmes, administering equitable merit-based scholarships for deserving rural and underprivileged students."
    },
    {
      title: "Disciplinary & Grievance Redressal Committee",
      badge: "Ethics & Student Welfare",
      desc: "Upholds the highest standards of professional courtroom decorum, student safety, campus harmony, and zero-tolerance anti-ragging compliance mandated by Bar Council of India and State University guidelines."
    },
    {
      title: "Internal Quality Assurance Cell (IQAC)",
      badge: "Academic Quality Benchmarks",
      desc: "Drives continuous pedagogical improvement, faculty research facilitation, moot court performance audits, and digital law library database enrichment across each academic term."
    }
  ];

  const defaultManagementPillars = [
    {
      title: "Constitutional Ethics & Integrity",
      desc: "Instilling deep respect for the rule of law, professional advocate ethics, and statutory justice from day one of legal education."
    },
    {
      title: "Clinical Advocacy Mastery",
      desc: "Investing in authentic courtrooms, trial drafting clinics, and regular judicial interactions to bridge doctrine with practice."
    },
    {
      title: "Inclusive Higher Education",
      desc: "Extending accessible legal education to first-generation learners and rural students through institutional financial assistance."
    },
    {
      title: "Statutory Regulatory Excellence",
      desc: "Maintaining seamless alignment with the Bar Council of India and Tamil Nadu Dr. Ambedkar Law University norms."
    }
  ];

  const committees =
    data.committees && Array.isArray(data.committees) && data.committees.length > 0
      ? data.committees
      : defaultGovernanceCommittees;

  const principles =
    data.principles && Array.isArray(data.principles) && data.principles.length > 0
      ? data.principles
      : defaultManagementPillars;

  const committeeIcons = [Building, Scale, GraduationCap, ShieldCheck, FileCheck2];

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
        category={data.badge || "Leadership & Governance"}
        title={data.title || "Management & Governing Body"}
        subtitle={
          data.subtitle ||
          "Strategic stewardship, educational trust leadership, and regulatory governance dedicated to transformative legal education."
        }
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* 1. EXECUTIVE TRUST OVERVIEW */}
          <div className="bg-white rounded-2xl border border-[#E5E0D8] p-8 sm:p-10 shadow-sm space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
              {data.heading || "Institutional Governance & Trust Administration"}
            </h2>

            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              {data.content ||
                "Annai College of Law functions under the esteemed auspices of the Annai Educational and Charitable Trust, an established educational foundation with over 26 years of academic excellence and community enrichment across Kumbakonam and the Thanjavur delta."}
            </p>

            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              {data.contentSecondary ||
                "The governing management provides strategic leadership, ensures statutory compliance with apex regulatory bodies including the Bar Council of India (BCI) and the Tamil Nadu Dr. Ambedkar Law University (TNDALU), and continually invests in state-of-the-art academic infrastructure, clinical legal aid, and student scholarships."}
            </p>

            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#E5E0D8]">
              <div>
                <span className="text-2xl font-bold font-serif text-[#C5A059] block">
                  {data.stat1Value || "26+"}
                </span>
                <span className="text-xs font-semibold text-[#1B315B]">
                  {data.stat1Label || "Years of Educational Trust Legacy"}
                </span>
              </div>
              <div>
                <span className="text-2xl font-bold font-serif text-[#C5A059] block">
                  {data.stat2Value || "100%"}
                </span>
                <span className="text-xs font-semibold text-[#1B315B]">
                  {data.stat2Label || "Statutory Regulatory Compliance"}
                </span>
              </div>
            </div>
          </div>

          {/* 2. GOVERNING COMMITTEES & COUNCILS */}
          <div className="space-y-6">
            <div className="border-b border-[#E5E0D8] pb-3">
              <h3 className="text-2xl font-bold font-serif text-[#1B315B]">
                {data.committeesHeading || "Institutional Councils & Committees"}
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] mt-1">
                {data.committeesSubtitle ||
                  "Multi-tiered governance framework ensuring ethical stewardship, academic quality, and statutory compliance."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {committees.map((comm: any, idx: number) => {
                const Icon = committeeIcons[idx % committeeIcons.length];
                return (
                  <div
                    key={idx}
                    className={`bg-white p-7 rounded-2xl border border-[#E5E0D8] shadow-sm hover:border-[#C5A059] transition flex flex-col justify-between space-y-4 ${
                      idx === 0 ? "md:col-span-2" : ""
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center">
                          <Icon className="w-6 h-6" />
                        </div>
                        {comm.badge && (
                          <span className="text-[11px] font-semibold text-[#64748B] bg-[#FAF8F5] px-2.5 py-1 rounded-md border border-[#E5E0D8]">
                            {comm.badge}
                          </span>
                        )}
                      </div>

                      <h4 className="text-lg font-bold font-serif text-[#1B315B]">
                        {comm.title}
                      </h4>

                      <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                        {comm.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. CORE GOVERNANCE PRINCIPLES */}
          <div className="bg-[#1B315B] text-white p-8 sm:p-10 rounded-2xl shadow-md space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                {data.principlesHeading || "Core Governance Principles"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-200">
                {data.principlesSubtitle ||
                  "Guiding doctrines that define administrative policy and student advocacy at Annai College of Law."}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {principles.map((pil: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-[#122342]/90 p-5 rounded-xl border border-white/10 space-y-3 hover:border-[#C5A059] transition"
                >
                  <div className="w-8 h-8 rounded-full bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40 flex items-center justify-center font-bold text-xs">
                    0{idx + 1}
                  </div>
                  <h4 className="font-bold text-sm font-serif text-white">
                    {pil.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {pil.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 4. STATUTORY ACCREDITATION & LEGAL MANDATE CARD */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] shadow-sm space-y-4">
            <div className="flex items-center gap-3 border-b border-[#E5E0D8] pb-3">
              <ShieldCheck className="w-6 h-6 text-[#C5A059]" />
              <h3 className="text-lg font-bold font-serif text-[#1B315B]">
                {data.statutoryHeading || "Statutory Governance & Regulatory Affiliation"}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              {data.statutoryContent ||
                "Annai College of Law complies with all administrative, infrastructural, and instructional directives laid down by the Bar Council of India (BCI), New Delhi and The Tamil Nadu Dr. Ambedkar Law University, Chennai. Faculty recruitment, examination systems, practical court training, and library investments adhere strictly to regulatory standards."}
            </p>
          </div>

          {/* 5. NOTICE CARD (ONLY DISPLAYS IF NON-EMPTY CMS NOTICE EXISTS) */}
          {hasValidNotice && (
            <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border-l-4 border-l-[#C5A059] border border-[#E5E0D8] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1B315B] uppercase tracking-wider">
                <Users className="w-4 h-4 text-[#C5A059]" /> Management Notice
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
                href="/about/college-profile"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">College Profile</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/about/vision-mission"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Vision & Mission</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/about/recognition-affiliation"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Affiliations &amp; Approvals</span>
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
