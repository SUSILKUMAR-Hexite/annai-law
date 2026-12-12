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
  Scale,
  ChevronRight,
  Gavel,
  Mic,
  Video,
  CheckCircle2,
  FileCheck2,
  ChevronDown
} from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";
import { MOOT_RULES, MOOT_RULES_OBJECTIVES } from "@/data/mootCourtRules";

type AssocPerson = { designation: string; name: string; role?: string };
type AssocGroup = { heading: string; people: AssocPerson[] };

/** Moot Court Association office-bearers. Can be overridden from the CMS (campus.mootCourt.association). */
const ASSOCIATION: AssocGroup[] = [
  {
    heading: "Patrons",
    people: [
      { designation: "Chief Patron", name: "Dr. A. Yahya Naeem", role: "Vice Chairman, Annai Group of Institutions" },
      {
        designation: "Patron",
        name: "Prof. Dr. P. Sangili Kannan, M.A., M.Phil., M.L., Ph.D. (Law - ID)",
        role: "Principal, Annai College of Law",
      },
    ],
  },
  {
    heading: "Faculty Committee",
    people: [
      { designation: "Faculty Coordinator", name: "Mr. S. Varun Sriram" },
      { designation: "Member", name: "Ms. Aiswarya Santhosh" },
      { designation: "Member", name: "Mrs. P. Backiyalakshmi" },
      { designation: "Member", name: "Ms. Menma Merlin Alexander" },
      { designation: "Member", name: "Ms. R. Rethiga" },
    ],
  },
  {
    heading: "Student Committee",
    people: [
      { designation: "President", name: "Mr. Srikanth J." },
      { designation: "Vice President", name: "Mr. Hariharan K." },
      { designation: "Vice President", name: "Ms. Akisthasri G." },
      { designation: "Member", name: "Navaneethan Kannan C." },
      { designation: "Member", name: "Thirumaran A.M." },
      { designation: "Member", name: "Prathiksha C." },
      { designation: "Member", name: "Srimathi M." },
      { designation: "Member", name: "Bargavi S." },
    ],
  },
];

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI"];

function AssocCard({ person }: { person: AssocPerson }) {
  return (
    <div className="bg-white rounded-xl border border-[#E5E0D8] border-t-2 border-t-[#C5A059] shadow-sm p-4 text-center space-y-1 hover:border-[#C5A059] hover:-translate-y-1 hover:shadow-md transition-all duration-300">
      <p className="text-[11px] font-bold text-[#C5A059] uppercase tracking-wide">{person.designation}</p>
      <h4 className="font-bold font-serif text-[#1B315B] leading-snug">{person.name}</h4>
      {person.role && <p className="text-xs text-[#64748B] leading-relaxed">{person.role}</p>}
    </div>
  );
}

export default function MootCourtPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullCampus = useCmsData<any>("campus");
  const data = fullCampus?.mootCourt || {};

  const title = data.title || "Moot Court Hall";
  const subtitle =
    data.subtitle ||
    "A simulated judicial courtroom designed to train students in appellate presentation, oral arguments, and memorial drafting.";
  const content =
    data.content ||
    "Equipped with authentic judicial benches, advocate podiums, witness boxes, and digital acoustic systems, the Moot Court Hall at Annai College of Law replicates the solemn architecture and proceedings of High Courts and the Supreme Court. The hall serves as the nucleus for weekly moot competitions, trial advocacy drills, client counseling simulations, and appellate debate workshops, transforming doctrinal legal theory into persuasive courtroom mastery.";

  const features: string[] = data.features || [
    "Authentic three-judge bench configuration with premium judicial seating and mahogany casework",
    "Counsel presentation podiums with integrated microphones, digital countdown timers, and evidence displays",
    "Integrated high-definition audio-visual recording setup for post-session advocacy review and performance analysis",
    "Spacious gallery seating for over 120 students to observe live trials and national moot court competitions",
    "Regular training sessions presided over by sitting judges, senior advocates, and legal luminaries",
  ];

  const association: AssocGroup[] = Array.isArray(data.association) && data.association.length ? data.association : ASSOCIATION;

  const trainingModules = [
    {
      title: "Appellate Oral Advocacy",
      desc: "Students learn how to frame arguments, address questions from the bench, maintain professional court etiquette, and present crisp legal propositions under timed courtroom conditions.",
      icon: Mic,
    },
    {
      title: "Memorial Drafting & Legal Writing",
      desc: "Rigorous workshops on formulating statements of jurisdiction, facts, issues, summary of pleadings, and Bluebook/Indian citation methodology required for national moot court competitions.",
      icon: FileCheck2,
    },
    {
      title: "Mock Trial & Cross-Examination",
      desc: "Simulated sessions focusing on chief examination, cross-examination of witnesses, evidentiary objections under the Indian Evidence Act, and criminal/civil procedural strategy.",
      icon: Gavel,
    },
    {
      title: "Bench Critiques & Video Feedback",
      desc: "Recorded rounds are reviewed with experienced advocate mentors to provide granular feedback on body language, voice modulation, legal reasoning, and rebuttal handling.",
      icon: Video,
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
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#C5A059] block">
                  Practical Advocacy Hub
                </span>
                <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#1B315B]">
                  Courtroom Advocacy & Trial Simulation
                </h2>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              {content}
            </p>

            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              Advocacy cannot be mastered through textbooks alone. The Moot Court Hall bridges the gap between academic doctrine and real-world litigation by instilling composure, courtroom etiquette, and sharp responsive reasoning. Under the guidance of our Moot Court Committee, students participate in simulated trials involving constitutional law, cyber jurisprudence, criminal law, and commercial arbitration.
            </p>
          </div>

          {/* Training Modules Grid */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold font-serif text-[#1B315B]">
              Advocacy Training & Competency Focus
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {trainingModules.map((item, idx) => {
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

          {/* Architecture & Infrastructure Specifications */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-5 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
              Courtroom Infrastructure & Features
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

          {/* Moot Court Association */}
          <div className="space-y-8">
            <div className="border-b border-[#E5E0D8] pb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#C5A059] block">Office-Bearers</span>
              <h2 className="text-2xl font-bold font-serif text-[#1B315B]">Moot Court Association</h2>
            </div>
            {association.map((g) => (
              <div key={g.heading} className="space-y-4">
                <h3 className="text-lg font-bold font-serif text-[#1B315B]">{g.heading}</h3>
                <div className={`grid gap-4 ${g.people.length <= 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"}`}>
                  {g.people.map((p, i) => (
                    <AssocCard key={`${p.name}-${i}`} person={p} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Moot Court Association Rules and Regulations */}
          <div id="rules" className="space-y-5 scroll-mt-28">
            <div className="border-b border-[#E5E0D8] pb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#C5A059] block">Moot Court Association</span>
              <h2 className="text-2xl font-bold font-serif text-[#1B315B]">Rules and Regulations</h2>
            </div>
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] shadow-sm space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#1B315B]">Objectives</h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{MOOT_RULES_OBJECTIVES}</p>
            </div>
            <div className="space-y-3">
              {MOOT_RULES.map((sec, si) => (
                <details
                  key={sec.title}
                  className="group bg-white rounded-xl border border-[#E5E0D8] shadow-sm open:border-[#C5A059] transition"
                >
                  <summary className="cursor-pointer list-none flex items-center gap-3 px-5 py-4 select-none">
                    <span className="w-8 h-8 rounded-lg bg-[#1B315B] text-[#C5A059] text-[11px] font-bold flex items-center justify-center shrink-0">
                      {ROMAN[si]}
                    </span>
                    <span className="flex-1 font-bold font-serif text-[#1B315B] text-sm sm:text-base">{sec.title}</span>
                    <ChevronDown className="w-4 h-4 text-[#C5A059] transition group-open:rotate-180" />
                  </summary>
                  <ol className="px-5 pb-5 pt-1 space-y-2.5 text-xs sm:text-sm text-[#475569] leading-relaxed list-decimal pl-12 marker:text-[#C5A059] marker:font-bold">
                    {sec.items.map((it, ii) =>
                      typeof it === "string" ? (
                        <li key={ii}>{it}</li>
                      ) : (
                        <li key={ii}>
                          {it.text}
                          <ol className="mt-1.5 space-y-1 list-[lower-alpha] pl-6">
                            {it.sub.map((x, xi) => (
                              <li key={xi}>{x}</li>
                            ))}
                          </ol>
                        </li>
                      )
                    )}
                  </ol>
                </details>
              ))}
            </div>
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
                  <span className="text-[10px] text-[#64748B]">Legal research & archives</span>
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
                href="/student-life/clubs"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <div>
                  <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059] block">
                    Moot Court Association
                  </span>
                  <span className="text-[10px] text-[#64748B]">Student societies & events</span>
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
