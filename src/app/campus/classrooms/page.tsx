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
  Building2,
  ChevronRight,
  MonitorPlay,
  Volume2,
  Users2,
  CheckCircle2,
  Layers
} from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

export default function ClassroomsPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullCampus = useCmsData<any>("campus");
  const data = fullCampus?.classrooms || {};

  const title = data.title || "Modern Classrooms";
  const subtitle =
    data.subtitle ||
    "Spacious, well-ventilated lecture halls equipped with audio-visual learning aids.";
  const content =
    data.content ||
    "Designed to cultivate intellectual curiosity and active legal debate, our lecture halls feature tiered amphitheater seating, high-resolution multimedia projectors, and optimal acoustic dampening. Each classroom is engineered to support the Socratic teaching methodology, encouraging vigorous dialogue between professors and students while seamlessly integrating digital statutes, case briefs, and statutory commentaries into daily lectures.";

  const features: string[] = data.features || [
    "Tiered gallery seating arrangements ensuring unobstructed sightlines and clear visual focus",
    "Smart interactive displays and ceiling-mounted sound reinforcement for dynamic lectures",
    "Natural daylighting and climate-controlled cross-ventilation for an energetic academic environment",
    "High-speed campus Wi-Fi connectivity for instantaneous statute reference and case law retrieval",
    "Dedicated seminar rooms for focused clinical legal studies, tutorial discussions, and drafting clinics",
  ];

  const classroomFeatures = [
    {
      title: "Tiered Amphitheater Seating",
      desc: "Graduated seating rows ensure that every student maintains direct eye contact with faculty and fellow peers, transforming lectures from passive listening into dynamic judicial dialogues.",
      icon: Layers,
    },
    {
      title: "Audio-Visual Smart Technology",
      desc: "High-definition projectors, digital projection surfaces, and multi-channel sound systems enable faculty to display landmark judgments, constitutional debates, and statutory amendments on-the-fly.",
      icon: MonitorPlay,
    },
    {
      title: "Acoustic Clarity & Climate Comfort",
      desc: "Engineered acoustic paneling eliminates echo and outside interference, paired with wide windows for natural illumination and climate-control cooling for extended sessions.",
      icon: Volume2,
    },
    {
      title: "Small-Group Tutorial Enclaves",
      desc: "Adjoining discussion suites accommodate specialized seminar tracks, student drafting workshops, and pro-active mentoring circles under senior faculty guidance.",
      icon: Users2,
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
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#C5A059] block">
                  Instructional Infrastructure
                </span>
                <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#1B315B]">
                  Academic Lecture Theatres & Smart Classrooms
                </h2>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              {content}
            </p>

            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              At Annai College of Law, the classroom is an arena of intellectual debate. Lectures are designed to deconstruct foundational legal doctrines, examine current socio-legal developments, and analyze conflicting judicial opinions. Our instructional spaces are designed to encourage analytical precision, articulate argument framing, and collaborative learning.
            </p>
          </div>

          {/* Classroom Features Grid */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold font-serif text-[#1B315B]">
              Learning Environment & Technical Amenities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {classroomFeatures.map((item, idx) => {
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
              Classroom Specifications & Amenities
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
                  <span className="text-[10px] text-[#64748B]">10,000+ legal volumes</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#C5A059]" />
              </Link>
              <Link
                href="/campus/moot-court"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <div>
                  <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059] block">
                    Moot Court Hall
                  </span>
                  <span className="text-[10px] text-[#64748B]">Trial advocacy arena</span>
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
                  <span className="text-[10px] text-[#64748B]">Safe campus living</span>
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
