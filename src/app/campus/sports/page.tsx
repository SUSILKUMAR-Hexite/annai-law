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
  Award,
  ChevronRight,
  Trophy,
  Dumbbell,
  Target,
  CheckCircle2
} from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

export default function SportsPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullCampus = useCmsData<any>("campus");
  const data = fullCampus?.sports || {};

  const title = data.title || "Sports & Recreation";
  const subtitle =
    data.subtitle ||
    "Outdoor sports grounds, indoor games, and annual athletic meets.";
  const content =
    data.content ||
    "Believing that mental clarity and legal resilience are forged through physical vitality, Annai College of Law offers expansive sports infrastructure and recreational spaces. Students have access to well-maintained outdoor athletic fields for cricket, football, and volleyball, alongside modern indoor facilities for table tennis, chess, and badminton. Regular athletic meets and sports tournaments foster camaraderie, leadership, and a healthy balance to intensive legal studies.";

  const features: string[] = data.features || [
    "Full-sized multi-purpose sports field for cricket, football, and track and field events",
    "Standard outdoor volleyball, basketball, and throwball courts with floodlighting for evening practice",
    "Indoor recreational arena featuring competitive table tennis, carrom boards, and chess corners",
    "Fully equipped student fitness center and gymnasium with cardio and strength conditioning equipment",
    "Annual inter-collegiate sports championship and yoga wellness sessions for mental relaxation",
  ];

  const sportsZones = [
    {
      title: "Outdoor Athletic Grounds",
      desc: "Expansive multi-acre sports fields accommodating inter-class football leagues, cricket matches with dedicated net practice wickets, and track and field sprint events.",
      icon: Target,
    },
    {
      title: "Court Sports & Floodlit Practice",
      desc: "Standard volleyball, throwball, and basketball courts equipped with evening floodlights, enabling students to train and unwind after long courtroom and library sessions.",
      icon: Trophy,
    },
    {
      title: "Indoor Recreation Arena",
      desc: "A dedicated indoor sports wing housing professional-grade table tennis boards, tournament carrom sets, and a quiet chess alcove for strategic mindset development.",
      icon: Award,
    },
    {
      title: "Fitness Center & Gymnasium",
      desc: "Equipped with modern cardiovascular machines, resistance training equipment, free weights, and dedicated stretching mats supervised by physical fitness instructors.",
      icon: Dumbbell,
    },
  ];



  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Campus Facilities"
        title={title}
        subtitle={subtitle}
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Main Overview Card */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#C5A059] block">
                  Campus Life & Athletics
                </span>
                <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#1B315B]">
                  Athletics, Physical Fitness & Recreation
                </h2>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              {content}
            </p>

            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              The rigorous practice of law demands high mental endurance, strategic thinking, and resilience. Physical activity on our grounds allows students to decompress, build lasting team bonds with peers across different academic years, and maintain lifelong fitness habits that safeguard physical and emotional well-being.
            </p>
          </div>

          {/* Sports Facilities Grid */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold font-serif text-[#1B315B]">
              Athletic Facilities & Recreation Spaces
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {sportsZones.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white p-6 rounded-xl border border-[#E5E0D8] space-y-3 shadow-sm hover:border-[#C5A059] transition"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-bold font-serif text-[#1B315B]">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Key Features List */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-5 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
              Infrastructure & Activities
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-[#64748B]">
              {features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>


          {/* Related Campus Facilities */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
              Explore Related Campus Facilities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/campus/library"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <div>
                  <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059] block">
                    Law Library
                  </span>
                  <span className="text-[10px] text-[#64748B]">Academic resources</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#C5A059]" />
              </Link>
              <Link
                href="/campus/hostel"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <div>
                  <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059] block">
                    Hostel Facilities
                  </span>
                  <span className="text-[10px] text-[#64748B]">Campus residences</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#C5A059]" />
              </Link>
              <Link
                href="/student-life/clubs"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <div>
                  <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059] block">
                    Clubs & Committees
                  </span>
                  <span className="text-[10px] text-[#64748B]">Sports & cultural club</span>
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
