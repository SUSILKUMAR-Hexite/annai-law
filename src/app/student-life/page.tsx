"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { Users, Award } from "lucide-react";

export default function StudentLifePage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Student Life & Leadership"
        title="Student Clubs & Activities"
        subtitle="Moot court society, legal aid activities, sports, cultural events, and legal awareness seminars."
      />

      <section className="py-16 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white p-8 rounded-xl border border-[#E5E0D8] space-y-4 shadow-sm">
            <h2 className="text-xl font-bold font-serif flex items-center gap-2">
              <Users className="w-5 h-5 text-[#C5A059]" /> Holistic Student Development
            </h2>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Student life at Annai College of Law combines rigorous legal training with leadership development, inter-collegiate competitions, moot court society practices, and social legal aid outreach.
            </p>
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
