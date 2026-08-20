"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { FileText, CheckCircle2 } from "lucide-react";

export default function AdmissionsPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Admissions Desk"
        title="Admission Overview & Guidelines"
        subtitle="Begin your journey towards a rewarding legal career with Annai College of Law."
      />

      <section className="py-16 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white p-8 rounded-xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h2 className="text-xl font-bold font-serif flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#C5A059]" /> Application Procedure
            </h2>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Admissions to 5-Year B.A., LL.B. (Hons.), 5-Year B.Com., LL.B. (Hons.), and 3-Year LL.B. degree programmes are conducted strictly in accordance with eligibility guidelines set by the university and Bar Council standards.
            </p>
            <div className="space-y-3 text-xs">
              <div className="p-4 bg-[#FAF8F5] rounded-lg border border-[#E5E0D8] flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#0B132B] text-white flex items-center justify-center font-bold text-xs shrink-0">1</span>
                <div>
                  <h4 className="font-bold text-[#0B132B]">Submit Online Application</h4>
                  <p className="text-[#64748B]">Fill out the online application form with personal and academic details.</p>
                </div>
              </div>
              <div className="p-4 bg-[#FAF8F5] rounded-lg border border-[#E5E0D8] flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#0B132B] text-white flex items-center justify-center font-bold text-xs shrink-0">2</span>
                <div>
                  <h4 className="font-bold text-[#0B132B]">Document Verification</h4>
                  <p className="text-[#64748B]">Verification of HSC mark statements, degree certificates, and transfer certificates.</p>
                </div>
              </div>
              <div className="p-4 bg-[#FAF8F5] rounded-lg border border-[#E5E0D8] flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#0B132B] text-white flex items-center justify-center font-bold text-xs shrink-0">3</span>
                <div>
                  <h4 className="font-bold text-[#0B132B]">Seat Allotment & Admission Confirmation</h4>
                  <p className="text-[#64748B]">Pay admission fees to confirm enrollment in your preferred law programme.</p>
                </div>
              </div>
            </div>
            <div className="text-center pt-4">
              <button
                onClick={() => setIsApplyModalOpen(true)}
                className="gold-btn px-8 py-3 rounded text-xs font-bold uppercase tracking-wider shadow"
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
