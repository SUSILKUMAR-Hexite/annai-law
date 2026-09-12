"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { Building, BookOpen, Scale } from "lucide-react";

export default function CampusPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Campus & Infrastructure"
        title="Modern Campus Facilities"
        subtitle="Explore our academic buildings, law library, moot court hall, and campus grounds."
      />

      <section className="py-16 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-[#E5E0D8] space-y-3 shadow-sm">
              <Scale className="w-6 h-6 text-[#C5A059]" />
              <h3 className="text-lg font-bold font-serif">Moot Court Hall</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Simulated judicial bench and courtroom environment for trial advocacy practice and memorial drafting.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-[#E5E0D8] space-y-3 shadow-sm">
              <BookOpen className="w-6 h-6 text-[#C5A059]" />
              <h3 className="text-lg font-bold font-serif">Law Library</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Thousands of AIR law reports, statutory volumes, legal journals, and digital research databases.
              </p>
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
