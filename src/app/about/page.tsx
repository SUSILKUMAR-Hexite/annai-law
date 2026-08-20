"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { Building, ShieldCheck, Award, GraduationCap, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Institutional Profile"
        title="About Annai College of Law"
        subtitle="Shape your future in legal education with Annai College of Law in Tamil Nadu, India."
      />

      <section className="py-16 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white p-8 sm:p-10 rounded-xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h2 className="text-2xl font-bold font-serif">Building the Next Generation of Legal Professionals</h2>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Annai College of Law is an educational organisation (law college) located in Tamil Nadu, India. It provides legal education programmes, moot court training, legal research exposure, and legal aid activities for law students. Teaching combines classroom instruction with moot court practice, legal aid camps, seminars, and guest lectures by legal practitioners.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E5E0D8] text-xs">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
                <span className="font-semibold">Structured Legal Curriculum</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
                <span className="font-semibold">Library, Moot Court & Classrooms</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
                <span className="font-semibold">Legal Aid, Clubs & Seminars</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
                <span className="font-semibold">Professional Faculty Guidance</span>
              </div>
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
