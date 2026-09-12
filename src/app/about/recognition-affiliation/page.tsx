"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { Landmark, Scale, GraduationCap, ChevronRight, Info } from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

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
        subtitle={data.subtitle || "Recognized and approved by apex legal and higher education authorities in India."}
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3">
              <div className="h-[1px] w-12 sm:w-20 bg-[#C5A059]" />
              <div className="w-2 h-2 rounded-full bg-[#C5A059]" />
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#1B315B]">
                APPROVALS & AFFILIATIONS
              </h2>
              <div className="w-2 h-2 rounded-full bg-[#C5A059]" />
              <div className="h-[1px] w-12 sm:w-20 bg-[#C5A059]" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1. University Affiliation */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm hover:border-[#C5A059] transition flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center">
                  <Landmark className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-wider block">
                  State Law University
                </span>
                <h3 className="font-bold text-base text-[#1B315B] font-serif">
                  Affiliated to Tamil Nadu Dr. Ambedkar Law University
                </h3>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Affiliated to Tamil Nadu's apex specialized law university (TNDALU, Chennai), offering standard university curriculum and degrees.
                </p>
              </div>
              <div className="pt-3 border-t border-[#E5E0D8] text-[11px] font-semibold text-[#1B315B]">
                State Government University
              </div>
            </div>

            {/* 2. Bar Council of India Approval */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm hover:border-[#C5A059] transition flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center">
                  <Scale className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-wider block">
                  Apex Regulatory Council
                </span>
                <h3 className="font-bold text-base text-[#1B315B] font-serif">
                  Approved by Bar Council of India
                </h3>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Duly approved by the Bar Council of India (BCI), New Delhi, qualifying graduates for enrollment as Advocates in any Bar Council in India.
                </p>
              </div>
              <div className="pt-3 border-t border-[#E5E0D8] text-[11px] font-semibold text-[#1B315B]">
                Statutory Professional Body
              </div>
            </div>

            {/* 3. UGC Recognition */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm hover:border-[#C5A059] transition flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-wider block">
                  University Grants Commission
                </span>
                <h3 className="font-bold text-base text-[#1B315B] font-serif">
                  Recognized under 2(f) & 12(B) of UGC Act
                </h3>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Officially recognized under Section 2(f) and Section 12(B) of the University Grants Commission (UGC) Act, 1956, Government of India.
                </p>
              </div>
              <div className="pt-3 border-t border-[#E5E0D8] text-[11px] font-semibold text-[#1B315B]">
                Central Higher Education Status
              </div>
            </div>
          </div>

          {data.notice && (
            <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border-l-4 border-l-[#C5A059] border-y border-r border-[#E5E0D8] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1B315B] uppercase tracking-wider">
                <Info className="w-4 h-4 text-[#C5A059]" /> Statutory Notice
              </div>
              <p className="text-xs text-[#64748B] leading-relaxed">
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
                href="/about/principal-message"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Principal's Message</span>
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
