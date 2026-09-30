"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { CheckCircle2, Clock, GraduationCap, Briefcase, ArrowRight } from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

export default function LlbThreeYearPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const rawProgrammes = useCmsData<any[]>("programmes", []);
  const prog = rawProgrammes?.find(
    (p: any) => p.id === "llb-three-year" || p.slug === "/courses/llb-three-year"
  ) || {};

  const programHighlights: string[] =
    prog.programHighlights && Array.isArray(prog.programHighlights) && prog.programHighlights.length > 0
      ? (prog.programHighlights as string[])
      : [
          "Integrated curriculum with theory and practical exposure",
          "Regular moot court, seminars and workshops",
          "Internship and field visit opportunities",
          "Focus on research, legal writing and advocacy skills",
          "Student mentoring and career guidance",
        ];

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category={prog.category || "3-Year Graduate Degree"}
        title={prog.title || "LL.B.,"}
        subtitle={
          prog.description ||
          "Designed for university graduates holding a bachelor's degree seeking entry into advocacy, litigation, corporate counsel, and judicial services."
        }
      />

      <section className="py-16 bg-[#F8F6F0] flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Course Details */}
          <div className="lg:col-span-8 space-y-10">
            {/* Overview */}
            <div className="bg-white p-8 rounded-xl border border-[#E5E0D8] space-y-4 shadow-sm">
              <h2 className="text-2xl font-bold font-serif text-[#1B315B]">Programme Overview</h2>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                The 3-Year LL.B., programme at Annai College of Law provides comprehensive legal instruction for graduates from diverse disciplines. The curriculum emphasizes procedural mastery, statutory interpretation, courtroom simulation, and ethical advocacy.
              </p>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                Students participate in regular moot court sessions, clinical legal drafting, legal aid outreach camps, and court visitations that prepare them for the rigorous demands of litigation and judicial services.
              </p>
            </div>

            {/* Official Program Highlights */}
            <div className="bg-white p-8 rounded-xl border border-[#E5E0D8] space-y-5 shadow-sm">
              <div className="border-b border-[#E5E0D8] pb-3">
                <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#1B315B]">
                  PROGRAM HIGHLIGHTS
                </h2>
              </div>
              <ul className="space-y-3.5 text-xs sm:text-sm text-[#1B315B]">
                {programHighlights.map((hl: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                    <span className="leading-relaxed font-medium">{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Career Opportunities */}
            <div className="bg-white p-8 rounded-xl border border-[#E5E0D8] space-y-4 shadow-sm">
              <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
                Career Opportunities
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                Graduates can enroll as advocates with the Bar Council of India to practice before all courts across India, appear for judicial magistrate examinations, or work as legal counsel in public and private sector enterprises, banks, and non-governmental organizations.
              </p>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 space-y-5 shadow-sm">
              <h3 className="text-lg font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-2">
                Course Summary
              </h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-[#E5E0D8]/60">
                  <span className="text-[#64748B]">Course:</span>
                  <span className="font-bold text-[#1B315B]">{prog.course || prog.title || "LL.B.,"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E5E0D8]/60">
                  <span className="text-[#64748B]">Duration:</span>
                  <span className="font-bold text-[#1B315B]">{prog.duration || "3 Years"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E5E0D8]/60">
                  <span className="text-[#64748B]">Eligibility:</span>
                  <span className="font-bold text-[#1B315B]">{prog.eligibility || "Any Degree from recognized University"}</span>
                </div>
              </div>
              <button
                onClick={() => setIsApplyModalOpen(true)}
                className="gold-btn w-full py-3 rounded font-bold text-xs uppercase tracking-wider block text-center shadow"
              >
                Apply Online Now
              </button>
            </div>

            <div className="bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl p-6 space-y-3.5 shadow-sm">
              <h4 className="text-sm font-bold font-serif text-[#1B315B]">
                Looking for 5-Year B.A.LL.B.?
              </h4>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Integrated law programme for students completing 10+2 higher secondary.
              </p>
              <Link
                href="/courses/ba-llb-honours"
                className="w-full py-2.5 px-4 rounded-lg bg-[#1B315B] text-[#C5A059] hover:bg-[#1B315B]/90 font-bold text-xs uppercase tracking-wider flex items-center justify-between transition group shadow-sm"
              >
                <span>Explore B.A.LL.B. (5 Years)</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C5A059] group-hover:translate-x-1 transition-transform" />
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
