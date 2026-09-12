"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { Briefcase, ChevronRight, CheckCircle2, Award } from "lucide-react";

export default function PlacementsPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Career Guidance"
        title="Placements, Internships & Careers"
        subtitle="Judicial clerkships, chamber internships, corporate legal counsel placements, and career development."
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          {/* Details */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm hover:border-[#C5A059] transition">
            <h2 className="text-2xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
              Career Pathways for Graduates
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1B315B]">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059]" /> High Court & Trial Court Advocacy
                </div>
                <p className="text-xs text-[#64748B]">Bar enrolment and independent litigation before District Courts, High Court, and Tribunals.</p>
              </div>

              <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1B315B]">
                  <Award className="w-4 h-4 text-[#C5A059]" /> Judicial Services Examination
                </div>
                <p className="text-xs text-[#64748B]">Guidance for Civil Judge (Junior Division) and Assistant Public Prosecutor competitive exams.</p>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border-l-4 border-l-[#C5A059] border-y border-r border-[#E5E0D8] space-y-2">
            <p className="text-xs text-[#64748B] leading-relaxed">
              Course details, fees, dates and eligibility must be verified against the latest official admission notification of the college.
            </p>
          </div>

          {/* Related Pages */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
              Related pages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/courses"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Law Courses</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/student-life"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Student Life</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/about"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">About College</span>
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
