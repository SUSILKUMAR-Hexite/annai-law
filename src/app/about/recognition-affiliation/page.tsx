"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { Landmark, Scale, ChevronRight, Info } from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";
import { AffiliationCardLink, AffiliationDocPill, BciCardLink, BciDocPill } from "@/components/AffiliationDocLink";

export default function RecognitionAffiliationPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullAbout = useCmsData<any>("about");
  const data = fullAbout?.recognition || {};

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="About Annai College of Law"
        title={data.title || "Approvals & Affiliations"}
        subtitle={data.subtitle || "Approved and affiliated with apex statutory legal and state university authorities in India."}
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3">
              <div className="h-[1px] w-12 sm:w-24 bg-[#C5A059]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#C5A059]" />
              <h2 className="text-sm sm:text-base font-bold uppercase tracking-widest text-[#1B315B]">
                APPROVALS &amp; AFFILIATIONS
              </h2>
              <div className="w-2.5 h-2.5 rounded-full bg-[#C5A059]" />
              <div className="h-[1px] w-12 sm:w-24 bg-[#C5A059]" />
            </div>
            <p className="text-sm sm:text-base text-[#64748B] mt-3">
              Comprehensive statutory accreditations and official university recognitions governing Annai College of Law.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* 1. University Affiliation (click: affiliation certificate) */}
            <div className="relative cursor-pointer bg-white p-8 sm:p-10 rounded-2xl sm:rounded-3xl border border-[#E5E0D8] space-y-6 shadow-sm hover:border-[#C5A059] hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-5">
                <div className="w-16 h-16 rounded-2xl bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition-all duration-300 shadow-sm">
                  <Landmark className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl sm:text-2xl text-[#1B315B] font-serif leading-snug">
                  Affiliated to Tamil Nadu Dr. Ambedkar Law University
                </h3>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  Affiliated to Tamil Nadu&apos;s premier apex specialized law university (TNDALU, Chennai), offering official state curriculum, semester examinations, and university degrees.
                </p>

                <ul className="space-y-2.5 pt-2 text-xs sm:text-sm text-[#64748B]">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                    <span>Apex State Law University Curriculum</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                    <span>Conferment of B.A.LL.B. &amp; LL.B. Degrees</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                    <span>Centralized University Examinations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                    <span>
                      Temporary Affiliation for 2026-27 &amp; 2027-28, up to 60 students per course (Certificate No.4578/Regr/Acad/A4/2024, dated
                      25.05.2026)
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-5 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-bold text-[#1B315B] bg-[#FAF8F5] px-3.5 py-1.5 rounded-lg border border-[#E5E0D8]">
                  State Government University
                </span>
                <AffiliationDocPill />
              </div>
              <AffiliationCardLink />
            </div>

            {/* 2. Bar Council of India Approval (click: BCI approval letter) */}
            <div className="relative cursor-pointer bg-white p-8 sm:p-10 rounded-2xl sm:rounded-3xl border border-[#E5E0D8] space-y-6 shadow-sm hover:border-[#C5A059] hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-5">
                <div className="w-16 h-16 rounded-2xl bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition-all duration-300 shadow-sm">
                  <Scale className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl sm:text-2xl text-[#1B315B] font-serif leading-snug">
                  Approved by Bar Council of India
                </h3>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  Duly approved and recognized by the Bar Council of India (BCI), New Delhi, qualifying graduates for enrollment as Advocates in any Bar Council across India.
                </p>

                <ul className="space-y-2.5 pt-2 text-xs sm:text-sm text-[#64748B]">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                    <span>Statutory Professional Body Recognition</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                    <span>Pan-India Advocate Enrollment Eligibility</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                    <span>Legal Practice in High Courts &amp; Supreme Court</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                    <span>
                      Approval for 2026-27, one section of 60 students each in 3-year LL.B. and 5-year B.A. LL.B. (BCI:D 864:2026, dated
                      05.08.2026)
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-5 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-bold text-[#1B315B] bg-[#FAF8F5] px-3.5 py-1.5 rounded-lg border border-[#E5E0D8]">
                  Statutory Professional Body
                </span>
                <BciDocPill />
              </div>
              <BciCardLink />
            </div>

          </div>

          {data.notice && typeof data.notice === "string" && data.notice.trim() !== "" && !data.notice.startsWith("[") && (
            <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border-l-4 border-l-[#C5A059] border-y border-r border-[#E5E0D8] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1B315B] uppercase tracking-wider">
                <Info className="w-4 h-4 text-[#C5A059]" /> Official Notice
              </div>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                {data.notice}
              </p>
            </div>
          )}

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
                href="/about/chairman-message"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Chairman&apos;s Message</span>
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
