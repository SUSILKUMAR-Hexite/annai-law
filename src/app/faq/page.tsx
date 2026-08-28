"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

import { JsonLd } from "@/components/JsonLd";

export default function FaqPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const rawFaqs = useCmsData<any>("faqs");
  const faqs = Array.isArray(rawFaqs) ? rawFaqs : (rawFaqs as any)?.items || [];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq: any) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans">
      <JsonLd data={faqSchema} />
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Help & Support"
        title="Frequently Asked Questions"
        subtitle="Answers to common questions regarding law admissions, course eligibility, fees, and campus life."
      />

      <section className="py-16 bg-[#F8F6F0] flex-grow">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {faqs.map((faq: any, idx: number) => (
            <div
              key={faq.id || idx}
              className="bg-white border border-[#E5E0D8] rounded-xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-5 text-left font-bold text-sm text-[#0B132B] flex justify-between items-center hover:bg-[#FAF8F5] transition"
              >
                <span>{faq.question}</span>
                {openIndex === idx ? (
                  <ChevronUp className="w-4 h-4 text-[#C5A059] shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#C5A059] shrink-0" />
                )}
              </button>
              {openIndex === idx && (
                <div className="px-5 pb-5 text-xs text-[#64748B] leading-relaxed border-t border-[#E5E0D8]/60 pt-3">
                  {faq.answer}
                </div>
              )}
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
