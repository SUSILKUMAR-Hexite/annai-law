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
  Home,
  ChevronRight,
  ShieldCheck,
  Utensils,
  BookOpen,
  HeartPulse,
  CheckCircle2
} from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

export default function HostelPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullCampus = useCmsData<any>("campus");
  const data = fullCampus?.hostel || {};

  const title = data.title || "Hostel Facilities";
  const subtitle =
    data.subtitle ||
    "Safe, comfortable, and well-managed residential accommodation for outstation students.";
  const content =
    data.content ||
    "Annai College of Law provides secure, hygienic, and well-appointed residential facilities for outstation students, creating a supportive home away from home. Supervised by resident wardens and protected by 24/7 security personnel and surveillance systems, the hostel offers spacious furnished rooms, round-the-clock power and water utilities, hygienic dining halls, and dedicated quiet study lounges that nurture academic discipline and lasting friendships.";

  const features: string[] = data.features || [
    "Well-ventilated twin and triple-sharing rooms furnished with individual cots, study desks, and storage wardrobes",
    "24/7 campus security personnel, electronic biometric access control, and complete CCTV corridor coverage",
    "Hygienic steam-cooking dining facility serving wholesome, nutritious South and North Indian meals",
    "Dedicated quiet evening study halls and discussion lounges with high-speed Wi-Fi access",
    "On-campus medical first-aid center with 24/7 doctor-on-call support and emergency ambulance arrangement",
  ];

  const residentialPillars = [
    {
      title: "Round-the-Clock Safety & Security",
      desc: "Gated entry gates with biometric authentication, dedicated security guards at all wings, strict visitor protocols, and comprehensive 24/7 CCTV surveillance across all common areas.",
      icon: ShieldCheck,
    },
    {
      title: "Hygienic Dining & Nutritious Mess",
      desc: "Spacious dining hall operating under strict food safety standards, serving freshly prepared vegetarian and non-vegetarian meals designed to provide balanced nutrition for active students.",
      icon: Utensils,
    },
    {
      title: "Dedicated Study Lounges & Wi-Fi",
      desc: "Quiet reading halls on residential floors permit late-night study sessions, group project discussions, and moot research without disturbing roommates.",
      icon: BookOpen,
    },
    {
      title: "Health, Wellness & First-Aid",
      desc: "An on-campus dispensary equipped with essential first-aid and medical supplies, backed by on-call doctors and rapid emergency transport links to Kumbakonam hospitals.",
      icon: HeartPulse,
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
                <Home className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#C5A059] block">
                  Student Accommodation
                </span>
                <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#1B315B]">
                  Residential Living & Student Welfare
                </h2>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              {content}
            </p>

            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              Living on campus provides outstation students with a rich community experience, enabling close collaboration with fellow classmates, easy evening access to the law library, and participation in after-hours moot court preparation. Our residential guidelines balance personal freedom with strict safety protocols and disciplined academic schedules.
            </p>
          </div>

          {/* Residential Pillars Grid */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold font-serif text-[#1B315B]">
              Core Living Amenities & Services
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {residentialPillars.map((item, idx) => {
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
              Room Specifications & Amenities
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
                  <span className="text-[10px] text-[#64748B]">Quiet study spaces</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#C5A059]" />
              </Link>
              <Link
                href="/campus/sports"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <div>
                  <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059] block">
                    Sports & Games
                  </span>
                  <span className="text-[10px] text-[#64748B]">Athletic grounds & gym</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#C5A059]" />
              </Link>
              <Link
                href="/campus/classrooms"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <div>
                  <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059] block">
                    Modern Classrooms
                  </span>
                  <span className="text-[10px] text-[#64748B]">Smart lecture halls</span>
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
