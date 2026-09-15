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
  ChevronRight,
  Database,
  Users,
  CheckCircle2,
  Scale
} from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

export default function LibraryPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullCampus = useCmsData<any>("campus");
  const data = fullCampus?.library || {};

  const title = data.title || "Law Library";
  const subtitle =
    data.subtitle ||
    "Comprehensive collection of statutory law reports, text books, legal journals, and digital research databases.";
  const content =
    data.content ||
    "The Annai College of Law Library is the academic cornerstone of our institution, offering students, research scholars, and faculty members access to an extensive collection of over 10,000 legal volumes, national and international law reports, judicial commentaries, and leading law journals. Equipped with dedicated high-speed internet terminals, digital research kiosks, and quiet study bays, it empowers aspiring advocates to master statutory research, case analysis, and legal drafting in a serene learning atmosphere.";

  const features: string[] = data.features || [
    "Comprehensive archives of All India Reporter (AIR), Supreme Court Cases (SCC), and Madras Law Journal (MLJ)",
    "Digital legal database access including Manupatra, SCC Online, and open-access legal research networks",
    "Extensive collection of standard legal commentaries by eminent jurists across civil, criminal, and constitutional law",
    "Quiet individual reading bays, dedicated moot court preparation zones, and group discussion rooms",
    "Automated library cataloguing and lending system with digital book tracking and reprographic services",
  ];

  const resourceCategories = [
    {
      title: "Statutory Law Reports & Case Law",
      desc: "Complete bound series of Supreme Court Cases (SCC), All India Reporter (AIR), Criminal Law Journal (CrLJ), Company Cases, and Madras High Court Reports dating back decades for historical precedent research.",
      icon: Scale,
    },
    {
      title: "Digital Legal Databases",
      desc: "High-speed internet workstations providing seamless access to e-journals, Manupatra, SCC Online, Indian Kanoon premium features, and national legal repositories for comprehensive case brief formulation.",
      icon: Database,
    },
    {
      title: "Scholarly Treatises & Bare Acts",
      desc: "Authoritative commentaries by jurists including D.D. Basu, Mulla, Ratanlal & Dhirajlal, and Avatar Singh, alongside updated central and state bare acts, law commission reports, and legislative gazettes.",
      icon: BookOpen,
    },
    {
      title: "Moot Court & Research Enclave",
      desc: "Dedicated collaborative study bays reserved for student moot court teams to formulate case arguments, draft memorials, and conduct intensive comparative legal research without disturbance.",
      icon: Users,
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
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#C5A059] block">
                  Academic Cornerstone
                </span>
                <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#1B315B]">
                  Library Infrastructure & Legal Repository
                </h2>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              {content}
            </p>

            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              The library serves as a quiet intellectual sanctuary where law students transition from classroom lectures to self-directed statutory inquiry. With an ever-growing catalog curated under the guidance of our Library Advisory Committee, the facility supports specialized study across constitutional law, corporate jurisprudence, criminal law, environmental regulations, and human rights.
            </p>
          </div>

          {/* Key Resource Pillars */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold font-serif text-[#1B315B]">
              Core Collections & Research Services
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {resourceCategories.map((cat, idx) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white p-6 rounded-xl border border-[#E5E0D8] space-y-3 shadow-sm hover:border-[#C5A059] transition"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-bold font-serif text-[#1B315B]">
                      {cat.title}
                    </h4>
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Facility Highlights & Amenities */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-5 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
              Key Features & Academic Resources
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
                href="/campus/moot-court"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <div>
                  <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059] block">
                    Moot Court Hall
                  </span>
                  <span className="text-[10px] text-[#64748B]">Trial simulation arena</span>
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
              <Link
                href="/campus/hostel"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <div>
                  <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059] block">
                    Hostel Facilities
                  </span>
                  <span className="text-[10px] text-[#64748B]">Student residences</span>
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
