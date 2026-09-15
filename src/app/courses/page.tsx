"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { CheckCircle2, Clock, ArrowRight } from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";
import { JsonLd } from "@/components/JsonLd";

export default function CoursesPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const rawProgrammes = useCmsData<any[]>("programmes", []);
  const programmes = Array.isArray(rawProgrammes) ? rawProgrammes : [];

  const programHighlights = [
    "Integrated curriculum with theory and practical exposure",
    "Regular moot court, seminars and workshops",
    "Internship and field visit opportunities",
    "Focus on research, legal writing and advocacy skills",
    "Student mentoring and career guidance"
  ];

  const courseListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Law Degree Programmes at Annai College of Law",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "item": {
          "@type": "Course",
          "name": "B.A.LL.B.,",
          "description": "5-Year Integrated Degree in Law combining humanities with core legal instruction.",
          "provider": {
            "@type": "CollegeOrUniversity",
            "name": "Annai College of Law",
            "sameAs": "https://annaicollegeoflaw.com"
          },
          "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": "Full-time",
            "duration": "5 Years"
          }
        }
      },
      {
        "@type": "ListItem",
        "position": 2,
        "item": {
          "@type": "Course",
          "name": "LL.B.,",
          "description": "3-Year Professional Graduate Degree in Law.",
          "provider": {
            "@type": "CollegeOrUniversity",
            "name": "Annai College of Law",
            "sameAs": "https://annaicollegeoflaw.com"
          },
          "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": "Full-time",
            "duration": "3 Years"
          }
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <JsonLd data={courseListSchema} />
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Legal Education Programmes"
        title="Courses Offered & Program Highlights"
        subtitle="Bar Council of India (BCI) approved law degree programmes designed for high academic rigor, courtroom advocacy, and judicial excellence."
      />

      <section className="py-16 bg-[#F8F6F0] flex-grow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* 1. COURSES OFFERED (COURSE DETAILS) */}
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                COURSES OFFERED
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B]">
                Bar Council of India approved undergraduate law degree programmes
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* B.A.LL.B. Card */}
              <div className="bg-white border border-[#E5E0D8] rounded-2xl p-8 space-y-6 shadow-sm hover:border-[#C5A059] transition flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3">
                    <span className="text-[11px] font-bold text-[#C5A059] uppercase tracking-wider bg-[#FAF8F5] px-2.5 py-1 rounded border border-[#E5E0D8]">
                      5-Year Integrated Degree
                    </span>
                    <span className="text-xs font-semibold text-[#1B315B] bg-white px-2.5 py-1 rounded-md border border-[#E5E0D8] flex items-center gap-1.5 shadow-2xs">
                      <Clock className="w-3.5 h-3.5 text-[#C5A059]" /> 5 Years
                    </span>
                  </div>

                  <h4 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                    B.A.LL.B.,
                  </h4>

                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Designed for 10+2 students seeking to enter the legal profession directly after school. Integrates foundational humanities and social sciences with rigorous courtroom advocacy, substantive law, and mandatory internships.
                  </p>

                  <div className="bg-[#FAF8F5] p-4 rounded-xl border border-[#E5E0D8] space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1B315B] block">
                      Eligibility Requirement:
                    </span>
                    <p className="text-xs font-bold text-[#C5A059]">
                      10+2 in any stream
                    </p>
                  </div>

                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1B315B] block">
                      Core Program Highlights:
                    </span>
                    <ul className="space-y-2 text-xs text-[#64748B]">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                        <span>Integrated curriculum with theory and practical exposure</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                        <span>Regular moot court, seminars and workshops</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                        <span>Internship and field visit opportunities</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1B315B] block">
                      Career Scope:
                    </span>
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      Litigation Advocate, Judicial Services Officer, Corporate Legal Advisor, Public Prosecutor, Legal Analyst.
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#E5E0D8] flex items-center justify-between gap-4">
                  <Link
                    href="/courses/ba-llb-honours"
                    className="text-xs font-bold text-[#1B315B] hover:text-[#C5A059] inline-flex items-center gap-1 transition"
                  >
                    View Degree Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => setIsApplyModalOpen(true)}
                    className="gold-btn px-5 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider shadow"
                  >
                    Apply Now
                  </button>
                </div>
              </div>

              {/* LL.B. Card */}
              <div className="bg-white border border-[#E5E0D8] rounded-2xl p-8 space-y-6 shadow-sm hover:border-[#C5A059] transition flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3">
                    <span className="text-[11px] font-bold text-[#C5A059] uppercase tracking-wider bg-[#FAF8F5] px-2.5 py-1 rounded border border-[#E5E0D8]">
                      3-Year Graduate Degree
                    </span>
                    <span className="text-xs font-semibold text-[#1B315B] bg-white px-2.5 py-1 rounded-md border border-[#E5E0D8] flex items-center gap-1.5 shadow-2xs">
                      <Clock className="w-3.5 h-3.5 text-[#C5A059]" /> 3 Years
                    </span>
                  </div>

                  <h4 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                    LL.B.,
                  </h4>

                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Designed for graduates in arts, science, commerce, or engineering seeking professional entry into law. Focuses on procedural mastery, civil & criminal litigation, judicial examination preparation, and client counseling.
                  </p>

                  <div className="bg-[#FAF8F5] p-4 rounded-xl border border-[#E5E0D8] space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1B315B] block">
                      Eligibility Requirement:
                    </span>
                    <p className="text-xs font-bold text-[#C5A059]">
                      Any Degree from recognized University
                    </p>
                  </div>

                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1B315B] block">
                      Core Program Highlights:
                    </span>
                    <ul className="space-y-2 text-xs text-[#64748B]">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                        <span>Focus on research, legal writing and advocacy skills</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                        <span>Regular moot court, seminars and workshops</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                        <span>Student mentoring and career guidance</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1B315B] block">
                      Career Scope:
                    </span>
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      High Court & Subordinate Court Advocate, Civil Judge / Magistrate, Bank & Corporate Legal Counsel, Legal Officer.
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#E5E0D8] flex items-center justify-between gap-4">
                  <Link
                    href="/courses/llb-three-year"
                    className="text-xs font-bold text-[#1B315B] hover:text-[#C5A059] inline-flex items-center gap-1 transition"
                  >
                    View Degree Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => setIsApplyModalOpen(true)}
                    className="gold-btn px-5 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider shadow"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 2. PROGRAM HIGHLIGHTS SECTION WITH GAVEL IMAGE */}
          <div className="bg-white border border-[#E5E0D8] rounded-2xl p-8 sm:p-10 shadow-sm relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B] tracking-tight">
                    PROGRAM HIGHLIGHTS
                  </h2>
                </div>

                <ul className="space-y-4 text-xs sm:text-sm text-[#1B315B] font-medium">
                  {programHighlights.map((hl, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center relative min-h-[240px]">
                <div className="relative w-full h-56 sm:h-64 rounded-xl overflow-hidden border border-[#E5E0D8] shadow-sm">
                  <Image
                    src="/images/program_highlights_gavel.png"
                    alt="Legal Gavel, Scales of Justice and Law Reports"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 450px"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Admission CTA */}
          <div className="bg-[#1B315B] text-white p-8 sm:p-10 rounded-2xl shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center sm:text-left">
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#C5A059]">
                Ready to Begin Your Legal Journey?
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 max-w-xl">
                Admissions are now open for both B.A.LL.B., (5 Years) and LL.B., (3 Years) programmes for the upcoming academic year.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/admissions/process"
                className="px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 border border-white/20 transition"
              >
                Admission Process
              </Link>
              <button
                onClick={() => setIsApplyModalOpen(true)}
                className="gold-btn px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider shadow"
              >
                Apply Online Now
              </button>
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
