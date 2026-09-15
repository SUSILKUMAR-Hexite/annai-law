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
  Landmark,
  Scale,
  GraduationCap,
  BookOpen,
  Feather,
  Users,
  Target,
  Eye,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

export default function AboutPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Institutional Profile"
        title="About Annai College of Law"
        subtitle="Quality Education for Today and Tomorrow — Committed to creating competent, ethical and socially responsible legal professionals."
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Main About Overview Box */}
          <div className="bg-white p-8 sm:p-12 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-xs font-bold uppercase tracking-wider">
              <span>26 Years of Excellence</span>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest block">
                ABOUT
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold font-serif text-[#1B315B]">
                ANNAI COLLEGE OF LAW
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#1B315B] font-medium leading-relaxed">
              Annai College of Law is committed to creating competent, ethical and socially responsible legal professionals. We blend academic excellence with practical training, legal research and professional ethics to shape the leaders of tomorrow.
            </p>

            {/* WE FOCUS ON - 4 Pillars */}
            <div className="pt-6 border-t border-[#E5E0D8] space-y-6">
              <div className="flex items-center gap-3">
                <div className="h-[1px] w-8 bg-[#C5A059]" />
                <h3 className="text-sm font-bold uppercase tracking-widest text-[#1B315B]">
                  WE FOCUS ON
                </h3>
                <div className="h-[1px] flex-grow bg-[#E5E0D8]" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] text-center flex flex-col items-center justify-center space-y-3 hover:border-[#C5A059] transition shadow-sm group">
                  <div className="w-12 h-12 rounded-xl bg-white text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition-colors">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-[#1B315B] uppercase leading-snug">
                    Academic Excellence
                  </span>
                  <p className="text-[11px] text-[#64748B]">Rigorous curriculum, statutory mastery, and scholarly distinction.</p>
                </div>

                <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] text-center flex flex-col items-center justify-center space-y-3 hover:border-[#C5A059] transition shadow-sm group">
                  <div className="w-12 h-12 rounded-xl bg-white text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition-colors">
                    <Scale className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-[#1B315B] uppercase leading-snug">
                    Practical Training
                  </span>
                  <p className="text-[11px] text-[#64748B]">Clinical courtroom advocacy, trial advocacy, and drafting workshops.</p>
                </div>

                <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] text-center flex flex-col items-center justify-center space-y-3 hover:border-[#C5A059] transition shadow-sm group">
                  <div className="w-12 h-12 rounded-xl bg-white text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition-colors">
                    <Feather className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-[#1B315B] uppercase leading-snug">
                    Legal Research
                  </span>
                  <p className="text-[11px] text-[#64748B]">Statutory interpretation, judicial precedent analysis, and research journals.</p>
                </div>

                <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] text-center flex flex-col items-center justify-center space-y-3 hover:border-[#C5A059] transition shadow-sm group">
                  <div className="w-12 h-12 rounded-xl bg-white text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition-colors">
                    <Users className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-[#1B315B] uppercase leading-snug">
                    Social Justice & Ethical Values
                  </span>
                  <p className="text-[11px] text-[#64748B]">Free legal aid outreach, pro-bono service, and constitutional ethics.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mission & Vision Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mission Box */}
            <div className="bg-white p-8 rounded-2xl border-2 border-[#C5A059]/40 shadow-sm space-y-4 hover:shadow-md transition">
              <div className="flex items-center gap-3 pb-3 border-b border-[#E5E0D8]">
                <div className="w-12 h-12 rounded-full bg-[#1B315B] text-[#C5A059] flex items-center justify-center shrink-0">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-serif text-[#1B315B]">MISSION</h3>
                  <div className="h-0.5 w-12 bg-[#C5A059] mt-0.5" />
                </div>
              </div>
              <div className="flex items-start gap-3 pt-2">
                <span className="w-2 h-2 rounded-full bg-[#C5A059] shrink-0 mt-2" />
                <p className="text-sm text-[#334155] leading-relaxed font-medium">
                  To be a premier institution of legal education, nurturing competent, ethical and socially responsible legal professionals.
                </p>
              </div>
            </div>

            {/* Vision Box */}
            <div className="bg-white p-8 rounded-2xl border-2 border-[#C5A059]/40 shadow-sm space-y-4 hover:shadow-md transition">
              <div className="flex items-center gap-3 pb-3 border-b border-[#E5E0D8]">
                <div className="w-12 h-12 rounded-full bg-[#1B315B] text-[#C5A059] flex items-center justify-center shrink-0">
                  <Eye className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-serif text-[#1B315B]">VISION</h3>
                  <div className="h-0.5 w-12 bg-[#C5A059] mt-0.5" />
                </div>
              </div>
              <ul className="space-y-3 pt-2">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#C5A059] shrink-0 mt-1.5" />
                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                    To provide quality legal education that fosters academic excellence, professional competence and ethical values.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#C5A059] shrink-0 mt-1.5" />
                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                    To equip students with practical legal skills through advocacy training, moot courts, internships and legal aid activities.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#C5A059] shrink-0 mt-1.5" />
                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                    To cultivate a sense of social justice, constitutional values and ethical thinking.
                  </p>
                </li>
              </ul>
            </div>
          </div>

          {/* Approvals & Affiliations */}
          <div className="bg-white p-8 sm:p-12 rounded-2xl sm:rounded-3xl border border-[#E5E0D8] space-y-8 shadow-sm">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <div className="flex items-center justify-center gap-3">
                <div className="h-[1px] w-12 sm:w-20 bg-[#C5A059]" />
                <div className="w-2 h-2 rounded-full bg-[#C5A059]" />
                <h3 className="text-sm sm:text-base font-bold uppercase tracking-widest text-[#1B315B]">
                  APPROVALS &amp; AFFILIATIONS
                </h3>
                <div className="w-2 h-2 rounded-full bg-[#C5A059]" />
                <div className="h-[1px] w-12 sm:w-20 bg-[#C5A059]" />
              </div>
              <p className="text-xs sm:text-sm text-[#64748B]">
                Apex state university and statutory national body accreditations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] text-center flex flex-col items-center justify-between space-y-4 hover:border-[#C5A059] hover:shadow-sm transition group">
                <div className="space-y-3 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-white text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition shadow-sm">
                    <Landmark className="w-8 h-8" />
                  </div>
                  <h4 className="text-base sm:text-lg font-bold font-serif text-[#1B315B]">
                    Affiliated to Tamil Nadu Dr. Ambedkar Law University
                  </h4>
                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                    Apex State Law University, Chennai, governing syllabus, examinations &amp; degrees.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#1B315B] bg-white px-3 py-1 rounded-lg border border-[#E5E0D8]">
                  State University
                </span>
              </div>

              <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] text-center flex flex-col items-center justify-between space-y-4 hover:border-[#C5A059] hover:shadow-sm transition group">
                <div className="space-y-3 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-white text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition shadow-sm">
                    <Scale className="w-8 h-8" />
                  </div>
                  <h4 className="text-base sm:text-lg font-bold font-serif text-[#1B315B]">
                    Approved by Bar Council of India
                  </h4>
                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                    Apex Statutory Regulatory Body, New Delhi, authorizing pan-India advocate practice.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#1B315B] bg-white px-3 py-1 rounded-lg border border-[#E5E0D8]">
                  Statutory Body
                </span>
              </div>

              <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] text-center flex flex-col items-center justify-between space-y-4 hover:border-[#C5A059] hover:shadow-sm transition group">
                <div className="space-y-3 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-white text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition shadow-sm">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <h4 className="text-base sm:text-lg font-bold font-serif text-[#1B315B]">
                    Recognized under 2(f) &amp; 12(B) of UGC Act
                  </h4>
                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                    University Grants Commission, New Delhi, ensuring central higher education standards.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#1B315B] bg-white px-3 py-1 rounded-lg border border-[#E5E0D8]">
                  Central UGC Status
                </span>
              </div>
            </div>
          </div>

          {/* Quick Sub-navigation */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] shadow-sm">
            <h3 className="text-sm font-bold font-serif text-[#1B315B] uppercase tracking-wider mb-4 border-b border-[#E5E0D8] pb-3">
              Explore More About Annai College of Law
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link
                href="/about/chairman-message"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Chairman&apos;s Message</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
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
