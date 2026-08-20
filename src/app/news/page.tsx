"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import defaultNews from "../../data/news.json";

export default function NewsPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [news, setNews] = useState<any[]>(defaultNews);

  useEffect(() => {
    fetch("/api/cms?section=news")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setNews(data.data);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Announcements & Press"
        title="News & Announcements"
        subtitle="Stay updated with official college notifications, admission schedules, moot court results, and campus events."
      />

      <section className="py-16 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {news.map((item, idx) => (
            <div
              key={item.id || idx}
              className="p-6 bg-white border border-[#E5E0D8] rounded-xl space-y-3 shadow-sm hover:border-[#C5A059] transition"
            >
              <div className="flex items-center gap-3">
                <span className="text-[10px] uppercase font-bold text-[#C5A059] bg-[#FAF8F5] px-2.5 py-0.5 rounded border border-[#E5E0D8]">
                  {item.type || "News"}
                </span>
                <span className="text-xs text-[#64748B]">{item.date}</span>
              </div>
              <h2 className="text-xl font-bold font-serif text-[#0B132B]">
                {item.title}
              </h2>
              <p className="text-xs text-[#64748B] leading-relaxed">{item.description}</p>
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
