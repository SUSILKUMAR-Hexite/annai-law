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
import { Quote, ChevronRight, Award, Scale, BookOpen } from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

export default function ChairmanMessagePage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullAbout = useCmsData<any>("about");
  const data = fullAbout?.chairmanMessage || fullAbout?.principalMessage || {};

  const author = data.author || "Dr. M. Anwar Kabir.";
  const role = data.role || "Chairman";
  const quote =
    data.quote ||
    "At Annai College of Law, we believe in shaping competent legal professionals with strong ethical values and a commitment to justice. Our goal is to provide an environment that encourages learning, critical thinking, advocacy and leadership. We welcome you to be a part of our journey towards excellence.";

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category={data.badge || "Leadership & Governance"}
        title={data.title || "Chairman's Message"}
        subtitle={
          data.subtitle ||
          "Shaping competent legal professionals with strong ethical values and a commitment to justice."
        }
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          {/* Chairman Profile & Message Card */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-8 shadow-sm">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 border-b border-[#E5E0D8] pb-8">
              <div className="relative w-48 h-60 sm:w-56 sm:h-72 rounded-2xl overflow-hidden shadow-md border-2 border-[#C5A059] shrink-0 bg-[#FAF8F5]">
                <Image
                  src={data.image || "/images/chairman_dr_anwar_kabir_portrait.png"}
                  alt={`${author}, ${role}`}
                  fill
                  className="object-cover object-top"
                  unoptimized
                  priority
                />
              </div>

              <div className="space-y-3 text-center flex-1 flex flex-col items-center justify-center my-auto self-center">
                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B] text-center">
                  {author}
                </h2>
                <p className="text-sm font-bold text-[#C5A059] uppercase tracking-wider text-center">
                  {role}, Annai College of Law
                </p>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed max-w-xl text-center mx-auto">
                  Guiding Annai College of Law towards academic rigor, clinical excellence, constitutional justice, and transformative legal scholarship in Tamil Nadu.
                </p>
              </div>
            </div>

            {/* Official Message Quote */}
            <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border-l-4 border-l-[#C5A059] border border-[#E5E0D8] space-y-4">
              <Quote className="w-8 h-8 text-[#C5A059] opacity-70" />
              <blockquote className="text-base sm:text-lg font-serif italic text-[#1B315B] leading-relaxed">
                "{quote}"
              </blockquote>
              <div className="pt-2">
                <p className="text-sm font-bold text-[#1B315B] font-serif">
                  {author}
                </p>
                <p className="text-xs text-[#C5A059] font-bold uppercase tracking-wider">
                  {role}
                </p>
              </div>
            </div>

            {/* Detailed Values */}
            <div className="space-y-4 pt-2">
              <h3 className="text-lg font-bold font-serif text-[#1B315B]">
                Commitment to Legal Education & Community Empowerment
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                Under the strategic stewardship of Chairman Dr. M. Anwar Kabir, Annai College of Law combines classic doctrinal jurisprudence with cutting-edge trial advocacy, institutional legal aid clinics, and state-of-the-art moot court training. Our mission remains steadfast: providing accessible, high-caliber legal education that empowers every student to uphold human dignity and statutory justice.
              </p>
            </div>
          </div>

          {/* Related Pages Navigation */}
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
                href="/about/vision-mission"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Vision & Mission</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/about/recognition-affiliation"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Recognition</span>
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
