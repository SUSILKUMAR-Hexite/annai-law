"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import {
  FileCheck,
  ChevronRight,
  ClipboardList,
  Search,
  Users2,
  CheckCircle2,
  CreditCard,
  ArrowRight
} from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

export default function AdmissionProcessPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullAdmissions = useCmsData<any>("admissions");
  const data = fullAdmissions?.admissionProcess || {};

  const admissionSteps = [
    {
      stepNumber: "Step 1",
      title: "Application Submission",
      icon: ClipboardList,
      desc: "Prospective candidates submit their application form either online via our official admission portal or in person at the college campus admissions desk along with academic records."
    },
    {
      stepNumber: "Step 2",
      title: "Application short listing",
      icon: Search,
      desc: "All submitted applications are scrutinized by the College Admission Committee based on merit in qualifying examinations (10+2 for B.A.LL.B., / Degree for LL.B.,) and regulatory eligibility."
    },
    {
      stepNumber: "Step 3",
      title: "Counseling & Document Verification",
      icon: Users2,
      desc: "Shortlisted candidates attend an in-person counseling session along with parent/guardian for original educational certificate and statutory identity verification."
    },
    {
      stepNumber: "Step 4",
      title: "Admission Confirmation",
      icon: CheckCircle2,
      desc: "Upon successful verification, the candidate is formally granted provisional seat allocation and issued an official admission confirmation order."
    },
    {
      stepNumber: "Step 5",
      title: "Fees payment",
      icon: CreditCard,
      desc: "Payment of prescribed tuition and statutory university enrollment fees to finalize seat registration and complete the admission process."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Admissions Roadmap"
        title="Admission Process"
        subtitle="Five clear steps to secure your seat at Annai College of Law."
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* 1. VISUAL WORKFLOW STEPPER MATCHING BROCHURE */}
          <div className="bg-[#1B315B] text-white p-8 sm:p-10 rounded-2xl shadow-md space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                ADMISSION PROCESS
              </h2>
              <p className="text-xs sm:text-sm text-slate-200">
                Five sequential steps from application to final seat enrollment
              </p>
            </div>

            {/* Stepper Cards / Icons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {admissionSteps.map((st, idx) => {
                const Icon = st.icon;
                return (
                  <div
                    key={st.stepNumber}
                    className="bg-[#122342]/90 border border-white/10 rounded-xl p-5 text-center flex flex-col items-center justify-start space-y-3 hover:border-[#C5A059] transition relative"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[11px] font-bold uppercase text-[#C5A059] block">
                        {st.stepNumber}
                      </span>
                      <h3 className="font-bold text-sm font-serif text-white leading-snug">
                        {st.title}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Clean Scholarship Footnote (No Sparkle, No Star) */}
            <div className="text-center pt-2 border-t border-white/10">
              <p className="text-xs sm:text-sm text-[#C5A059] font-medium italic">
                Merit-based scholarships and financial assistance are offered to deserving students.
              </p>
            </div>
          </div>

          {/* 2. DETAILED STEP-BY-STEP BREAKDOWN */}
          <div className="space-y-6">
            <div className="border-b border-[#E5E0D8] pb-3">
              <h3 className="text-2xl font-bold font-serif text-[#1B315B]">
                Step-by-Step Procedure & Requirements
              </h3>
            </div>

            <div className="space-y-4">
              {admissionSteps.map((st, idx) => {
                const Icon = st.icon;
                return (
                  <div
                    key={st.stepNumber}
                    className="bg-white p-6 sm:p-7 rounded-2xl border border-[#E5E0D8] shadow-sm hover:border-[#C5A059] transition flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] text-[#C5A059] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#C5A059] group-hover:text-white transition duration-200">
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#0F294A] text-[#C5A059] font-bold text-[10px] uppercase">
                          {st.stepNumber}
                        </span>
                        <h4 className="text-lg font-bold font-serif text-[#1B315B]">
                          {st.title}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed max-w-3xl">
                        {st.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. ADMISSION DESK CTA */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center sm:text-left">
              <h3 className="text-xl font-bold font-serif text-[#1B315B]">
                Begin Your Admission Application Today
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] max-w-xl">
                Submit your details online for B.A.LL.B., (5 Years) or LL.B., (3 Years) or get in touch with our admissions counselling desk.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider border border-[#1B315B] text-[#1B315B] hover:bg-[#1B315B] hover:text-white transition"
              >
                Contact Admissions Desk
              </Link>
              <button
                onClick={() => setIsApplyModalOpen(true)}
                className="gold-btn px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider shadow"
              >
                Apply Online Now
              </button>
            </div>
          </div>

          {/* 4. RELATED ADMISSIONS PAGES */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
              Related Admissions Pages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/admissions/eligibility"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <div>
                  <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059] block">
                    Eligibility Criteria
                  </span>
                  <span className="text-[10px] text-[#64748B]">10+2 & Graduate rules</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#C5A059]" />
              </Link>
              <Link
                href="/admissions/fees"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <div>
                  <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059] block">
                    Fee Structure
                  </span>
                  <span className="text-[10px] text-[#64748B]">Transparent schedules</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#C5A059]" />
              </Link>
              <Link
                href="/admissions/documents"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <div>
                  <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059] block">
                    Required Documents
                  </span>
                  <span className="text-[10px] text-[#64748B]">Verification checklist</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#C5A059]" />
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
