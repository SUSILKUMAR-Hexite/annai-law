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
  CreditCard,
  ChevronRight,
  Info,
  ShieldCheck,
  CheckCircle2,
  GraduationCap,
  Banknote,
  BookOpen,
  Scale,
  Building2,
  FileCheck2,
  ArrowRight
} from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

export default function FeesPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullAdmissions = useCmsData<any>("admissions");
  const data = fullAdmissions?.fees || {};

  const coursesList = Array.isArray(data.courses) ? data.courses : [];
  const breakdownList = Array.isArray(data.breakdown) ? data.breakdown : [];
  const paymentModesList = Array.isArray(data.paymentModes) ? data.paymentModes : [];

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Admissions Desk"
        title={data.title || "Fee Structure & Guidelines"}
        subtitle={
          data.subtitle ||
          "Transparent, regulatory-compliant fee schedules governed by university norms and state committee guidelines."
        }
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* NOTICE ALERT IF ACTIVE */}
          {data.notice &&
            typeof data.notice === "string" &&
            data.notice.trim() !== "" &&
            !data.notice.startsWith("[") && (
              <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border-l-4 border-l-[#C5A059] border-y border-r border-[#E5E0D8] space-y-2 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold text-[#C5A059] uppercase tracking-wider">
                  <Info className="w-4 h-4" /> Official Guideline Notice
                </div>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  {data.notice}
                </p>
              </div>
            )}

          {/* OVERVIEW & TRANSPARENCY METRICS */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-widest font-bold text-[#C5A059]">
                {data.badge || "Admissions Desk"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                {data.overviewHeading || "Transparent & Regulated Fee Policy"}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              {data.overviewContent ||
                "Annai College of Law maintains an ethical, transparent, and non-exploitative fee structure strictly adhering to the norms established by the Tamil Nadu Dr. Ambedkar Law University (TNDALU) and the Tamil Nadu State Fee Fixation Committee. We ensure that quality legal education remains accessible to meritorious aspirants from all socioeconomic backgrounds."}
            </p>

            {(data.stat1Value || data.stat2Value) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E5E0D8]">
                {data.stat1Value && (
                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#1B315B] text-[#C5A059] flex items-center justify-center font-serif text-xl font-bold shrink-0">
                      {data.stat1Value}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#1B315B]">
                        {data.stat1Label || "Fee Transparency & Receipts"}
                      </div>
                      <div className="text-[11px] text-[#64748B]">Official Audited Invoicing</div>
                    </div>
                  </div>
                )}
                {data.stat2Value && (
                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#C5A059] text-white flex items-center justify-center font-serif text-xl font-bold shrink-0">
                      {data.stat2Value}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#1B315B]">
                        {data.stat2Label || "Hidden or Capitation Charges"}
                      </div>
                      <div className="text-[11px] text-[#64748B]">Zero Capitation Guarantee</div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* COURSES FEE SCHEDULE CARDS */}
          {coursesList.length > 0 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold font-serif text-[#1B315B]">
                  {data.coursesHeading || "Academic Fee Schedules"}
                </h3>
                {data.coursesSubtitle && (
                  <p className="text-xs sm:text-sm text-[#64748B]">
                    {data.coursesSubtitle}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {coursesList.map((course: any, idx: number) => (
                  <div
                    key={idx}
                    className="bg-white p-7 sm:p-8 rounded-2xl border border-[#E5E0D8] shadow-sm flex flex-col justify-between space-y-6 hover:border-[#C5A059]/60 transition"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059] bg-[#FAF8F5] px-2.5 py-1 rounded border border-[#E5E0D8]">
                            {course.duration || "Full-Time Degree"}
                          </span>
                          <h4 className="text-xl font-bold font-serif text-[#1B315B] pt-1">
                            {course.courseName}
                          </h4>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] flex items-center justify-center text-[#1B315B] shrink-0">
                          <GraduationCap className="w-5 h-5 text-[#C5A059]" />
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] space-y-1">
                        <div className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">
                          Tuition Fee Schedule
                        </div>
                        <div className="text-sm font-bold text-[#1B315B]">
                          {course.tuitionPerYear}
                        </div>
                      </div>

                      {course.admissionFee && (
                        <div className="space-y-1">
                          <div className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">
                            Registration & Admission Fee
                          </div>
                          <div className="text-xs text-[#1B315B] font-medium">
                            {course.admissionFee}
                          </div>
                        </div>
                      )}

                      {course.inclusions && (
                        <div className="space-y-1.5 pt-2 border-t border-[#E5E0D8]">
                          <div className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">
                            Fee Coverage & Facilities Included
                          </div>
                          <p className="text-xs text-[#64748B] leading-relaxed">
                            {course.inclusions}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setIsApplyModalOpen(true)}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#1B315B] text-[#C5A059] hover:bg-[#1B315B]/90 font-bold text-xs tracking-wider uppercase transition flex items-center justify-center gap-2"
                      >
                        <span>Enquire For Admission</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FEE INCLUSIONS & BREAKDOWN CARDS */}
          {breakdownList.length > 0 && (
            <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold font-serif text-[#1B315B]">
                  {data.breakdownHeading || "Fee Inclusions & Components"}
                </h3>
                {data.breakdownSubtitle && (
                  <p className="text-xs sm:text-sm text-[#64748B]">
                    {data.breakdownSubtitle}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {breakdownList.map((item: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] space-y-2 hover:border-[#C5A059] transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-xs sm:text-sm text-[#1B315B]">
                        {item.title}
                      </span>
                      {item.badge && (
                        <span className="text-[10px] font-bold text-[#C5A059] bg-white px-2 py-0.5 rounded border border-[#E5E0D8]">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PAYMENT MODES & INSTRUCTIONS */}
          {paymentModesList.length > 0 && (
            <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#C5A059] uppercase tracking-wider">
                  <CreditCard className="w-4 h-4" /> Institutional Payment Guidelines
                </div>
                <h3 className="text-2xl font-bold font-serif text-[#1B315B]">
                  {data.paymentHeading || "Payment Modes & Instructions"}
                </h3>
                {data.paymentSubtitle && (
                  <p className="text-xs sm:text-sm text-[#64748B]">
                    {data.paymentSubtitle}
                  </p>
                )}
              </div>

              <div className="space-y-3.5">
                {paymentModesList.map((pay: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] flex items-start gap-4"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#1B315B] text-[#C5A059] flex items-center justify-center shrink-0 mt-0.5">
                      <Banknote className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <div className="font-bold text-xs sm:text-sm text-[#1B315B]">
                        {pay.mode}
                      </div>
                      <p className="text-xs text-[#64748B] leading-relaxed">
                        {pay.details}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FINANCIAL AID & SCHOLARSHIPS INFO */}
          {data.financialAidContent && (
            <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm">
              <h3 className="text-xl font-bold font-serif text-[#1B315B] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#C5A059]" />
                <span>{data.financialAidHeading || "Scholarships & Fee Concessions"}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                {data.financialAidContent}
              </p>
              <div className="pt-2">
                <Link
                  href="/admissions/scholarships"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#C5A059] hover:underline"
                >
                  <span>Explore All Available Government & Merit Scholarships</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}

          {/* STATUTORY / REGULATORY DISCLAIMER */}
          {data.disclaimerContent && (
            <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] space-y-2 text-xs text-[#64748B] leading-relaxed">
              <div className="font-bold text-[#1B315B] flex items-center gap-2 uppercase tracking-wider text-[11px]">
                <Scale className="w-4 h-4 text-[#C5A059]" />
                <span>{data.disclaimerHeading || "Official Fee Regulatory Notice"}</span>
              </div>
              <p>{data.disclaimerContent}</p>
            </div>
          )}

          {/* RELATED ADMISSION PAGES */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
              Related pages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/admissions/eligibility"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Eligibility</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/admissions/process"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Admission Process</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/admissions/scholarships"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Scholarships</span>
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
