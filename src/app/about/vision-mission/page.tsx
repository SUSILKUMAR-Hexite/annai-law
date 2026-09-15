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
  Target,
  Eye,
  ChevronRight,
  BookOpen,
  Scale,
  Feather,
  Users,
} from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

export default function VisionMissionPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullAbout = useCmsData<any>("about");
  const data = fullAbout?.visionMission || {};

  const missionText =
    data.mission ||
    "To be a premier institution of legal education, nurturing competent, ethical and socially responsible legal professionals.";

  const visionPoints = data.visionPoints || [
    "To provide quality legal education that fosters academic excellence, professional competence and ethical values.",
    "To equip students with practical legal skills through advocacy training, moot courts, internships and legal aid activities.",
    "To cultivate a sense of social justice, constitutional values and ethical thinking.",
  ];

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="About Annai College of Law"
        title="Mission & Vision"
        subtitle="Nurturing competent, ethical and socially responsible legal professionals for today and tomorrow."
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Mission Box */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border-2 border-[#C5A059]/40 space-y-5 shadow-sm hover:border-[#C5A059] transition">
            <div className="flex items-center gap-3 border-b border-[#E5E0D8] pb-4">
              <div className="w-12 h-12 rounded-full bg-[#1B315B] border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] shrink-0 shadow-sm">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                  MISSION
                </h2>
                <div className="h-0.5 w-16 bg-[#C5A059] mt-0.5" />
              </div>
            </div>
            <div className="flex items-start gap-3 pt-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C5A059] shrink-0 mt-2" />
              <p className="text-base sm:text-lg text-[#1B315B] leading-relaxed font-medium">
                {missionText}
              </p>
            </div>
          </div>

          {/* Vision Box */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border-2 border-[#C5A059]/40 space-y-6 shadow-sm hover:border-[#C5A059] transition">
            <div className="flex items-center gap-3 border-b border-[#E5E0D8] pb-4">
              <div className="w-12 h-12 rounded-full bg-[#1B315B] border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] shrink-0 shadow-sm">
                <Eye className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                  VISION
                </h2>
                <div className="h-0.5 w-16 bg-[#C5A059] mt-0.5" />
              </div>
            </div>
            
            <ul className="space-y-4 pt-1">
              {visionPoints.map((point: string, idx: number) => (
                <li key={idx} className="flex items-start gap-3.5 bg-[#FAF8F5] p-4 rounded-xl border border-[#E5E0D8]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C5A059] shrink-0 mt-2" />
                  <p className="text-sm sm:text-base text-[#1B315B] leading-relaxed font-normal">
                    {point}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Focus Areas (4 Pillars from Brochure) */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <div className="flex items-center gap-3 border-b border-[#E5E0D8] pb-3">
              <div className="h-[1px] w-6 bg-[#C5A059]" />
              <h3 className="text-lg sm:text-xl font-bold font-serif text-[#1B315B]">
                WE FOCUS ON
              </h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] flex items-center gap-4 hover:border-[#C5A059] transition">
                <div className="w-10 h-10 rounded-lg bg-white text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1B315B]">Academic Excellence</h4>
                  <p className="text-xs text-[#64748B]">Rigorous legal instruction and foundational jurisprudence.</p>
                </div>
              </div>

              <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] flex items-center gap-4 hover:border-[#C5A059] transition">
                <div className="w-10 h-10 rounded-lg bg-white text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center shrink-0">
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1B315B]">Practical Training</h4>
                  <p className="text-xs text-[#64748B]">Advocacy training, moot courts, and judicial internships.</p>
                </div>
              </div>

              <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] flex items-center gap-4 hover:border-[#C5A059] transition">
                <div className="w-10 h-10 rounded-lg bg-white text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center shrink-0">
                  <Feather className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1B315B]">Legal Research</h4>
                  <p className="text-xs text-[#64748B]">Case law analysis, statutory interpretation, and publication.</p>
                </div>
              </div>

              <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] flex items-center gap-4 hover:border-[#C5A059] transition">
                <div className="w-10 h-10 rounded-lg bg-white text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1B315B]">Social Justice & Ethical Values</h4>
                  <p className="text-xs text-[#64748B]">Free legal aid outreach and constitutional awareness.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation links */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
              Related pages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/about/college-profile"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">College Profile</span>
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
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Recognition & Affiliations</span>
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
