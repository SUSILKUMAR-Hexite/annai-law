"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import {
  Landmark,
  Scale,
  GraduationCap,
  BookOpen,
  Feather,
  Users,
  ChevronRight,
  CheckCircle2,
  Award,
  Info,
} from "lucide-react";

export default function CollegeProfilePage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [data, setData] = useState<any>({
    title: "College Profile",
    subtitle: "Annai College of Law - Quality Education For Today and Tomorrow",
    heading: "About Annai College of Law",
    content:
      "Annai College of Law is committed to creating competent, ethical and socially responsible legal professionals. We blend academic excellence with practical training, legal research and professional ethics to shape the leaders of tomorrow.",
    locationText: "Kumbakonam, Thanjavur District, Tamil Nadu, India.",
    keyOfferings: "Academic Excellence, Practical Training, Legal Research, and Social Justice & Ethical Values.",
    notice: "",
  });

  useEffect(() => {
    fetch("/api/cms?section=about")
      .then((res) => res.json())
      .then((resData) => {
        if (resData.success && resData.data?.collegeProfile) {
          setData((prev: any) => ({ ...prev, ...resData.data.collegeProfile }));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="About Annai College of Law"
        title={data.title || "College Profile"}
        subtitle={data.subtitle || "Quality Education For Today and Tomorrow"}
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          {/* Detailed Overview */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm hover:border-[#C5A059] transition">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest block">
                26 Years of Excellence
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
                {data.heading || "About Annai College of Law"}
              </h2>
            </div>
            
            <p className="text-sm sm:text-base text-[#1B315B] font-medium leading-relaxed">
              {data.content}
            </p>

            {/* WE FOCUS ON - 4 Pillars */}
            <div className="pt-4 border-t border-[#E5E0D8] space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-[1px] w-8 bg-[#C5A059]" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#1B315B]">
                  WE FOCUS ON
                </h3>
                <div className="h-[1px] flex-grow bg-[#E5E0D8]" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#E5E0D8] text-center space-y-2">
                  <BookOpen className="w-5 h-5 text-[#C5A059] mx-auto" />
                  <span className="text-[11px] font-bold text-[#1B315B] uppercase block">Academic Excellence</span>
                </div>
                <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#E5E0D8] text-center space-y-2">
                  <Scale className="w-5 h-5 text-[#C5A059] mx-auto" />
                  <span className="text-[11px] font-bold text-[#1B315B] uppercase block">Practical Training</span>
                </div>
                <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#E5E0D8] text-center space-y-2">
                  <Feather className="w-5 h-5 text-[#C5A059] mx-auto" />
                  <span className="text-[11px] font-bold text-[#1B315B] uppercase block">Legal Research</span>
                </div>
                <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#E5E0D8] text-center space-y-2">
                  <Users className="w-5 h-5 text-[#C5A059] mx-auto" />
                  <span className="text-[11px] font-bold text-[#1B315B] uppercase block">Social Justice & Ethics</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1B315B]">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059]" /> Location & Campus
                </div>
                <p className="text-xs text-[#64748B]">{data.locationText}</p>
              </div>

              <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1B315B]">
                  <Award className="w-4 h-4 text-[#C5A059]" /> Key Offerings
                </div>
                <p className="text-xs text-[#64748B]">{data.keyOfferings}</p>
              </div>
            </div>
          </div>

          {/* Approvals & Affiliations */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl sm:rounded-3xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <div className="flex items-center gap-3 border-b border-[#E5E0D8] pb-4">
              <div className="h-[1px] w-8 bg-[#C5A059]" />
              <h3 className="text-sm sm:text-base font-bold uppercase tracking-widest text-[#1B315B]">
                APPROVALS &amp; AFFILIATIONS
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] text-center space-y-3 flex flex-col items-center justify-between hover:border-[#C5A059] transition group">
                <div className="w-14 h-14 rounded-2xl bg-white text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition shadow-sm">
                  <Landmark className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm sm:text-base font-bold font-serif text-[#1B315B]">
                    Affiliated to Tamil Nadu Dr. Ambedkar Law University
                  </p>
                  <p className="text-xs text-[#64748B]">Apex State Law University, Chennai</p>
                </div>
              </div>

              <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] text-center space-y-3 flex flex-col items-center justify-between hover:border-[#C5A059] transition group">
                <div className="w-14 h-14 rounded-2xl bg-white text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition shadow-sm">
                  <Scale className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm sm:text-base font-bold font-serif text-[#1B315B]">
                    Approved by Bar Council of India
                  </p>
                  <p className="text-xs text-[#64748B]">Statutory Professional Body, New Delhi</p>
                </div>
              </div>

              <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] text-center space-y-3 flex flex-col items-center justify-between hover:border-[#C5A059] transition group">
                <div className="w-14 h-14 rounded-2xl bg-white text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition shadow-sm">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm sm:text-base font-bold font-serif text-[#1B315B]">
                    Recognized under 2(f) &amp; 12(B) of UGC Act
                  </p>
                  <p className="text-xs text-[#64748B]">University Grants Commission, New Delhi</p>
                </div>
              </div>
            </div>
          </div>

          {/* Official Notice Callout (Displays only if entered in CMS) */}
          {data.notice && typeof data.notice === "string" && data.notice.trim() !== "" && !data.notice.startsWith("[") && (
            <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#C5A059] uppercase tracking-wider">
                <Info className="w-4 h-4" /> Official Notice
              </div>
              <p className="text-xs sm:text-sm text-[#1B315B] font-mono leading-relaxed">
                {data.notice}
              </p>
            </div>
          )}

          {/* Related Pages */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
              Related pages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
              <Link
                href="/about/recognition-affiliation"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Recognition & Affiliation</span>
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
