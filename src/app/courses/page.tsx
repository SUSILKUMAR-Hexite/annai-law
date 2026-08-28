"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { GraduationCap, CheckCircle2, BookOpen, Briefcase, Award, Clock } from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";
import { JsonLd } from "@/components/JsonLd";

export default function CoursesPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const rawProgrammes = useCmsData<any[]>("programmes", []);
  const programmes = Array.isArray(rawProgrammes) ? rawProgrammes : [];

  const courseListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Law Degree Programmes at Annai College of Law",
    "itemListElement": programmes.map((prog, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "item": {
        "@type": "Course",
        "name": prog.title,
        "description": prog.description,
        "provider": {
          "@type": "CollegeOrUniversity",
          "name": "Annai College of Law",
          "sameAs": "https://annaicollegeoflaw.com"
        },
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "Full-time",
          "duration": prog.duration
        }
      }
    }))
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans">
      <JsonLd data={courseListSchema} />
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Academic Degrees & Syllabi"
        title="All Academic Law Programmes"
        subtitle="Explore complete degree structures, core subjects, eligibility criteria, and career prospects for all law programmes at Annai College of Law."
      />

      <section className="py-16 bg-[#F8F6F0] flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {programmes.map((prog, idx) => (
            <div
              key={prog.id || idx}
              id={prog.id}
              className="bg-white border border-[#E5E0D8] rounded-2xl p-8 sm:p-10 space-y-8 shadow-sm hover:border-[#C5A059] transition relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#C5A059]/10 via-transparent to-transparent pointer-events-none" />

              {/* Programme Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5E0D8] pb-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-[10px] font-bold text-[#C5A059] bg-[#FAF8F5] px-3 py-1 rounded border border-[#E5E0D8] uppercase tracking-wider">
                      {prog.category || "Degree Programme"}
                    </span>
                    {prog.duration && (
                      <span className="text-xs text-[#64748B] flex items-center gap-1 font-medium">
                        <Clock className="w-3.5 h-3.5 text-[#C5A059]" /> {prog.duration}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-bold font-serif text-[#0B132B]">
                    {prog.title}
                  </h2>
                </div>

                <button
                  onClick={() => setIsApplyModalOpen(true)}
                  className="gold-btn px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider shadow shrink-0 self-start md:self-center"
                >
                  Apply For {prog.title.split("—")[0]}
                </button>
              </div>

              {/* Description & Overview */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B132B]">Programme Overview</h3>
                <p className="text-xs text-[#64748B] leading-relaxed max-w-4xl">{prog.description}</p>
              </div>

              {/* Course Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                {/* Eligibility */}
                <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0B132B]">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059]" /> Eligibility Criteria
                  </div>
                  <p className="text-xs text-[#64748B] leading-relaxed">{prog.eligibility}</p>
                </div>

                {/* Core Subjects */}
                {prog.subjects && Array.isArray(prog.subjects) && (
                  <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#0B132B]">
                      <BookOpen className="w-4 h-4 text-[#C5A059]" /> Core Subjects Covered
                    </div>
                    <ul className="space-y-1 text-xs text-[#64748B]">
                      {prog.subjects.map((sub: string, sIdx: number) => (
                        <li key={sIdx}>• {sub}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Career Scope */}
                {prog.careerOptions && Array.isArray(prog.careerOptions) && (
                  <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#0B132B]">
                      <Briefcase className="w-4 h-4 text-[#C5A059]" /> Career Prospects
                    </div>
                    <ul className="space-y-1 text-xs text-[#64748B]">
                      {prog.careerOptions.map((car: string, cIdx: number) => (
                        <li key={cIdx}>• {car}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer onOpenApplyModal={() => setIsApplyModalOpen(true)} />
      <ApplyModal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} />
      <SearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
      <FloatingActionButtons onOpenApplyModal={() => setIsApplyModalOpen(true)} />
    </div>
  );
}
