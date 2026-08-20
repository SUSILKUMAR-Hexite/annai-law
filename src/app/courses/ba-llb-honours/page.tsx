"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";

export default function BaLlbHonoursPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="5-Year Integrated Degree"
        title="B.A., LL.B. (Hons.) — 5 Years"
        subtitle="A comprehensive five-year integrated undergraduate law programme combining humanities and social sciences with core legal subjects and clinical legal training."
      />

      <section className="py-16 bg-[#F8F6F0] flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Course Details */}
          <div className="lg:col-span-8 space-y-10">
            {/* Overview */}
            <div className="bg-white p-8 rounded-xl border border-[#E5E0D8] space-y-4 shadow-sm">
              <h2 className="text-2xl font-bold font-serif text-[#0B132B]">Programme Overview</h2>
              <p className="text-xs text-[#64748B] leading-relaxed">
                The B.A., LL.B. (Honours) programme at Annai College of Law is designed to create well-rounded legal professionals who understand social dynamics, political structures, and economic policies alongside statutory law and judicial precedent.
              </p>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Students undertake intensive classroom lectures, case law analysis, memorial drafting in the Moot Court Hall, and compulsory internships at law firms, advocacy chambers, legal aid centers, and courts.
              </p>
            </div>

            {/* Curriculum Highlights */}
            <div className="bg-white p-8 rounded-xl border border-[#E5E0D8] space-y-4 shadow-sm">
              <h2 className="text-2xl font-bold font-serif text-[#0B132B]">Core Curriculum & Subjects</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#E5E0D8] space-y-2">
                  <span className="font-bold text-[#C5A059]">Foundation Arts Subjects</span>
                  <ul className="space-y-1 text-[#64748B]">
                    <li>• Political Science & Statecraft</li>
                    <li>• Legal History & Jurisprudence</li>
                    <li>• General & Legal English</li>
                    <li>• Sociology of Law & Crime</li>
                  </ul>
                </div>

                <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#E5E0D8] space-y-2">
                  <span className="font-bold text-[#C5A059]">Core Legal Subjects</span>
                  <ul className="space-y-1 text-[#64748B]">
                    <li>• Constitutional Law of India</li>
                    <li>• Indian Penal Code & Criminal Procedure</li>
                    <li>• Code of Civil Procedure & Limitation Act</li>
                    <li>• Law of Contracts & Specific Relief</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 space-y-4 shadow-sm">
              <h3 className="text-lg font-bold font-serif text-[#0B132B] border-b border-[#E5E0D8] pb-2">Quick Facts</h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Duration:</span>
                  <span className="font-bold text-[#0B132B]">5 Years (10 Semesters)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Eligibility:</span>
                  <span className="font-bold text-[#0B132B]">Class 12 / HSC (45%)</span>
                </div>
              </div>
              <button
                onClick={() => setIsApplyModalOpen(true)}
                className="gold-btn w-full py-3 rounded font-bold text-xs uppercase tracking-wider block text-center shadow"
              >
                Apply Online Now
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
