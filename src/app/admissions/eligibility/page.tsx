"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { CheckCircle2, ChevronRight, GraduationCap } from "lucide-react";
import admissionsData from "@/data/admissions.json";
import { useCmsData } from "@/hooks/useCmsData";

export default function EligibilityPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullAdmissions = useCmsData("admissions", admissionsData);
  const data = fullAdmissions.eligibility;

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Admissions"
        title={data.title}
        subtitle={data.subtitle}
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm hover:border-[#C5A059] transition">
            <div className="flex items-center gap-3 border-b border-[#E5E0D8] pb-4">
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] flex items-center justify-center text-[#C5A059] shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0B132B]">
                In short
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {data.inShort}
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-3 shadow-sm">
              <h3 className="font-bold text-lg text-[#0B132B] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059]" /> 5-Year Integrated B.A. LL.B. (Hons.)
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">{data.integratedRules}</p>
            </div>

            <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-3 shadow-sm">
              <h3 className="font-bold text-lg text-[#0B132B] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059]" /> 3-Year LL.B. Degree Programme
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">{data.degreeRules}</p>
            </div>
          </div>

          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#0B132B] border-b border-[#E5E0D8] pb-3">
              Related pages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/admissions/process"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#0B132B] group-hover:text-[#C5A059]">Admission Process</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/admissions/fees"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#0B132B] group-hover:text-[#C5A059]">Fee Structure</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/admissions/documents"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#0B132B] group-hover:text-[#C5A059]">Required Documents</span>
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
