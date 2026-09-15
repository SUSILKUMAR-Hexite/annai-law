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
  BookOpen,
  Scale,
  Building2,
  Home,
  Award,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  Wifi,
  Sparkles,
  MapPin
} from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

export default function CampusPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const campusData = useCmsData<any>("campus");

  const facilities = [
    {
      key: "mootCourt",
      title: campusData?.mootCourt?.title || "Moot Court Hall",
      badge: campusData?.mootCourt?.badge || "Campus Infrastructure",
      subtitle:
        campusData?.mootCourt?.subtitle ||
        "A simulated judicial courtroom designed to train students in appellate presentation, oral arguments, and memorial drafting.",
      content:
        campusData?.mootCourt?.content ||
        "Equipped with authentic judicial benches, advocate podiums, witness boxes, and digital acoustic systems, the Moot Court Hall replicates the solemn architecture and proceedings of High Courts and the Supreme Court.",
      features: campusData?.mootCourt?.features || [
        "Authentic three-judge bench configuration with mahogany casework",
        "Counsel presentation podiums with integrated microphones & timers",
        "Integrated audio-visual recording setup for advocacy critique",
        "Spacious gallery seating for 120+ observers and trial participants"
      ],
      href: "/campus/moot-court",
      icon: Scale,
    },
    {
      key: "library",
      title: campusData?.library?.title || "Law Library",
      badge: campusData?.library?.badge || "Academic Resources",
      subtitle:
        campusData?.library?.subtitle ||
        "Comprehensive collection of statutory law reports, text books, legal journals, and digital research databases.",
      content:
        campusData?.library?.content ||
        "The Annai College of Law Library is the academic cornerstone of our institution, offering students, research scholars, and faculty access to over 10,000 legal volumes, national and international law reports, and legal research databases.",
      features: campusData?.library?.features || [
        "Archives of AIR, Supreme Court Cases (SCC), and Madras Law Journal",
        "Digital legal database terminals including Manupatra & SCC Online",
        "Quiet individual reading bays & dedicated moot research stations",
        "Automated lending system and digital repository access"
      ],
      href: "/campus/library",
      icon: BookOpen,
    },
    {
      key: "classrooms",
      title: campusData?.classrooms?.title || "Modern Classrooms",
      badge: campusData?.classrooms?.badge || "Campus Infrastructure",
      subtitle:
        campusData?.classrooms?.subtitle ||
        "Spacious, well-ventilated lecture halls equipped with audio-visual learning aids.",
      content:
        campusData?.classrooms?.content ||
        "Designed to cultivate intellectual curiosity and active legal debate, our lecture halls feature tiered amphitheater seating, multimedia projectors, and optimal acoustics supporting the Socratic teaching method.",
      features: campusData?.classrooms?.features || [
        "Tiered amphitheater seating ensuring direct interaction and focus",
        "Smart interactive displays & ceiling-mounted sound reinforcement",
        "Natural daylighting and climate-controlled cross-ventilation",
        "High-speed campus Wi-Fi for live statute and case research"
      ],
      href: "/campus/classrooms",
      icon: Building2,
    },
    {
      key: "hostel",
      title: campusData?.hostel?.title || "Hostel Facilities",
      badge: campusData?.hostel?.badge || "Student Accommodation",
      subtitle:
        campusData?.hostel?.subtitle ||
        "Safe, comfortable, and well-managed residential accommodation for outstation students.",
      content:
        campusData?.hostel?.content ||
        "Annai College of Law provides secure, hygienic residential facilities for male and female outstation students. Supervised by resident wardens and 24/7 security personnel, our hostels offer a disciplined and comfortable home away from home.",
      features: campusData?.hostel?.features || [
        "Furnished twin and triple-sharing rooms with cots, desks, & wardrobes",
        "24/7 campus security personnel and complete CCTV surveillance",
        "Hygienic dining facility serving nutritious balanced meals",
        "Dedicated quiet evening study halls & high-speed Wi-Fi access"
      ],
      href: "/campus/hostel",
      icon: Home,
    },
    {
      key: "sports",
      title: campusData?.sports?.title || "Sports & Recreation",
      badge: campusData?.sports?.badge || "Campus Life",
      subtitle:
        campusData?.sports?.subtitle ||
        "Outdoor sports grounds, indoor games, and annual athletic meets.",
      content:
        campusData?.sports?.content ||
        "Believing that mental stamina and resilience are nurtured through physical vitality, we offer expansive outdoor athletic grounds and indoor recreational arenas to encourage a balanced, energetic campus lifestyle.",
      features: campusData?.sports?.features || [
        "Multi-purpose athletic fields for cricket, football, and track events",
        "Standard outdoor volleyball, basketball, and throwball courts",
        "Indoor recreational arena with table tennis, carrom, and chess",
        "Student fitness gymnasium with conditioning equipment"
      ],
      href: "/campus/sports",
      icon: Award,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Campus & Infrastructure"
        title="Modern Legal Campus & Facilities"
        subtitle="Explore our purpose-built academic halls, rich law library, authentic moot court chamber, secure hostels, and vibrant recreational grounds."
      />

      {/* Main Facilities Section */}
      <section className="py-16 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Section Introduction */}
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059] block mb-2">
              World-Class Learning Environment
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
              Infrastructure Designed for Legal Excellence
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] mt-3 leading-relaxed">
              Situated in Kumbakonam, Tamil Nadu, Annai College of Law combines academic tradition with modern infrastructure. Every facility—from our specialized appellate courtroom to digital legal research bays—is engineered to inspire judicial rigor, advocacy confidence, and comprehensive professional growth.
            </p>
          </div>

          {/* Facilities Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((fac) => {
              const Icon = fac.icon;
              return (
                <div
                  key={fac.key}
                  className="bg-white rounded-2xl border border-[#E5E0D8] p-7 shadow-sm hover:shadow-md transition flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#C5A059] bg-[#C5A059]/10 px-3 py-1 rounded-full">
                        {fac.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold font-serif text-[#1B315B] group-hover:text-[#C5A059] transition">
                        {fac.title}
                      </h3>
                      <p className="text-xs text-[#64748B] font-medium mt-1">
                        {fac.subtitle}
                      </p>
                    </div>

                    <p className="text-xs text-[#64748B] leading-relaxed">
                      {fac.content}
                    </p>

                    <div className="pt-3 border-t border-[#E5E0D8]/60">
                      <h4 className="text-xs font-bold text-[#1B315B] uppercase tracking-wider mb-2">
                        Key Highlights:
                      </h4>
                      <ul className="space-y-2 text-xs text-[#64748B]">
                        {fac.features.slice(0, 3).map((feat: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#E5E0D8]">
                    <Link
                      href={fac.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B315B] group-hover:text-[#C5A059] transition"
                    >
                      Explore Full Details <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition duration-200" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Facts / Campus Highlights Bar */}
          <div className="bg-[#1B315B] rounded-2xl p-8 sm:p-10 text-white shadow-md">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              <div className="p-3">
                <p className="text-2xl sm:text-3xl font-bold font-serif text-[#C5A059]">10,000+</p>
                <p className="text-xs text-white/80 mt-1 uppercase tracking-wider font-medium">Law Volumes & Reports</p>
              </div>
              <div className="p-3">
                <p className="text-2xl sm:text-3xl font-bold font-serif text-[#C5A059]">120+</p>
                <p className="text-xs text-white/80 mt-1 uppercase tracking-wider font-medium">Courtroom Capacity</p>
              </div>
              <div className="p-3">
                <p className="text-2xl sm:text-3xl font-bold font-serif text-[#C5A059]">24/7</p>
                <p className="text-xs text-white/80 mt-1 uppercase tracking-wider font-medium">Campus Security & Wi-Fi</p>
              </div>
              <div className="p-3">
                <p className="text-2xl sm:text-3xl font-bold font-serif text-[#C5A059]">100%</p>
                <p className="text-xs text-white/80 mt-1 uppercase tracking-wider font-medium">Green & Serene Campus</p>
              </div>
            </div>
          </div>

          {/* Visit Campus CTA Banner */}
          <div className="bg-white rounded-2xl border border-[#E5E0D8] p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2 text-center sm:text-left">
              <h3 className="text-xl font-bold font-serif text-[#1B315B]">
                Experience Our Campus in Person
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] max-w-2xl">
                We invite prospective students, parents, and legal scholars to visit Annai College of Law, tour the moot court hall, and interact with our faculty.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="gold-btn px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm"
              >
                Plan Campus Visit
              </Link>
              <button
                onClick={() => setIsApplyModalOpen(true)}
                className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider border border-[#1B315B] text-[#1B315B] hover:bg-[#1B315B] hover:text-white transition"
              >
                Apply for Admission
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
