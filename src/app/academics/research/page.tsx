"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { BookOpen, CheckCircle2, ChevronRight, Info } from "lucide-react";
import academicsData from "@/data/academics.json";
import { useCmsData } from "@/hooks/useCmsData";

export default function ResearchPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullAcademics = useCmsData("academics", academicsData);
  const data = fullAcademics.research;

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Academics"
        title={data.title}
        subtitle={data.subtitle}
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm hover:border-[#C5A059] transition">
            <div className="flex items-center gap-3 border-b border-[#E5E0D8] pb-4">
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] flex items-center justify-center text-[#C5A059] shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0B132B]">
                In short
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {data.inShort}
            </p>
          </div>

          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h2 className="text-2xl font-bold font-serif text-[#0B132B] border-b border-[#E5E0D8] pb-3">
              {data.heading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {data.focusAreas.map((area: string, idx: number) => (
                <div key={idx} className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] space-y-2 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-[#0B132B]">{area}</span>
                </div>
              ))}
            </div>
          </div>

          {data.notice && (
            <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#C5A059] uppercase tracking-wider">
                <Info className="w-4 h-4" /> Official Notice
              </div>
              <p className="text-xs sm:text-sm text-[#0B132B] font-mono italic">
                {data.notice}
              </p>
            </div>
          )}

          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#0B132B] border-b border-[#E5E0D8] pb-3">
              Related pages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/courses"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#0B132B] group-hover:text-[#C5A059]">Academic Courses</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/academics/academic-calendar"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#0B132B] group-hover:text-[#C5A059]">Academic Calendar</span>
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
