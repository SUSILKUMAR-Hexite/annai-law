"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { ChevronRight } from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";
import { DEFAULT_CMS_DATA } from "@/data/defaultCmsData";

export default function PrincipalMessagePage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullAbout = useCmsData<any>("about");

  // Falls back to the built-in default if the saved CMS data predates this section.
  const principal = { ...DEFAULT_CMS_DATA.about.principalDesk, ...(fullAbout?.principalDesk || {}) };
  const paragraphs: string[] = (Array.isArray(principal.paragraphs) ? principal.paragraphs : []).filter(
    (p: unknown) => typeof p === "string" && p.trim()
  );

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Leadership & Governance"
        title={principal.heading || "Message from the Principal"}
        subtitle="Building sound legal knowledge, professional integrity and a commitment to justice."
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Principal Profile & Message */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-8 shadow-sm">
            <div className="text-center space-y-5 border-b border-[#E5E0D8] pb-8">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 mx-auto rounded-full overflow-hidden shadow-md bg-[#FAF8F5]">
                <Image
                  src={principal.image || "/images/principal_dr_p_sangili_kannan.jpg"}
                  alt={`${principal.author}, ${principal.role}`}
                  fill
                  className="object-cover"
                  unoptimized
                  priority
                />
              </div>
              <div className="space-y-1">
                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">{principal.author}</h2>
                <p className="text-sm font-bold text-[#C5A059] uppercase tracking-wider">{principal.role}</p>
              </div>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#475569] leading-relaxed">
              {principal.salutation && <p className="font-semibold text-[#1B315B]">{principal.salutation}</p>}
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="border-t border-[#E5E0D8] space-y-1">
              {principal.closing && <p className="text-sm text-[#64748B] italic pt-4">{principal.closing}</p>}
              <p className="text-base font-bold text-[#1B315B] font-serif">{principal.author}</p>
              <p className="text-xs text-[#C5A059] font-bold uppercase tracking-wider">{principal.role}</p>
            </div>
          </div>

          {/* Related Pages Navigation */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
              Related pages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { href: "/about/chairman-message", label: "Chairman's Message" },
                { href: "/about/college-profile", label: "College Profile" },
                { href: "/about/vision-mission", label: "Vision & Mission" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
                >
                  <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">{l.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              ))}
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
