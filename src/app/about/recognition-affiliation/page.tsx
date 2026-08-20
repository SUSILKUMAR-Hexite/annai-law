"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { ShieldCheck, ChevronRight, Award, Info } from "lucide-react";
import aboutData from "@/data/about.json";
import { useCmsData } from "@/hooks/useCmsData";

export default function RecognitionAffiliationPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullAbout = useCmsData("about", aboutData);
  const data = fullAbout.recognition;

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="About Annai College of Law"
        title={data.title}
        subtitle={data.subtitle}
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm hover:border-[#C5A059] transition">
            <div className="flex items-center gap-3 border-b border-[#E5E0D8] pb-4">
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] flex items-center justify-center text-[#C5A059] shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0B132B]">
                In short
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {data.inShort}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] space-y-3 shadow-sm">
              <Award className="w-6 h-6 text-[#C5A059]" />
              <h3 className="font-bold text-base text-[#0B132B]">Bar Council Approval</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">{data.barCouncil}</p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] space-y-3 shadow-sm">
              <ShieldCheck className="w-6 h-6 text-[#C5A059]" />
              <h3 className="font-bold text-base text-[#0B132B]">University Affiliation</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">{data.university}</p>
            </div>
          </div>

          {data.notice && (
            <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border-l-4 border-l-[#C5A059] border-y border-r border-[#E5E0D8] space-y-2">
              <p className="text-xs text-[#64748B] leading-relaxed">
                {data.notice}
              </p>
            </div>
          )}

          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#0B132B] border-b border-[#E5E0D8] pb-3">
              Related pages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/about/college-profile"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#0B132B] group-hover:text-[#C5A059]">College Profile</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/about/vision-mission"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#0B132B] group-hover:text-[#C5A059]">Vision & Mission</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/about/principal-message"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#0B132B] group-hover:text-[#C5A059]">Principal's Message</span>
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
