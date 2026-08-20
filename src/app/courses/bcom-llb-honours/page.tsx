"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";

export default function BcomLlbHonoursPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="5-Year Integrated Degree"
        title="B.Com., LL.B. (Hons.) — 5 Years"
        subtitle="Integrates corporate accounting, financial systems, and commerce principles with corporate law, taxation, and statutory practice."
      />

      <section className="py-16 bg-[#F8F6F0] flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            <div className="bg-white p-8 rounded-xl border border-[#E5E0D8] space-y-4 shadow-sm">
              <h2 className="text-2xl font-bold font-serif text-[#0B132B]">Programme Overview</h2>
              <p className="text-xs text-[#64748B] leading-relaxed">
                The B.Com., LL.B. (Honours) degree prepares students for corporate law practice, banking regulation, taxation, and intellectual property management.
              </p>
            </div>
          </div>
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 space-y-4 shadow-sm">
              <h3 className="text-lg font-bold font-serif text-[#0B132B]">Quick Facts</h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Duration:</span>
                  <span className="font-bold text-[#0B132B]">5 Years (10 Semesters)</span>
                </div>
              </div>
              <button
                onClick={() => setIsApplyModalOpen(true)}
                className="gold-btn w-full py-3 rounded font-bold text-xs uppercase tracking-wider block text-center shadow"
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
