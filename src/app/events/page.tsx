"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { ArrowRight, Calendar, Clock, ImageIcon, MapPin } from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

const EVENT_STATUS_STYLES: Record<string, string> = {
  completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  ongoing: "bg-amber-50 text-amber-700 border-amber-200",
  upcoming: "bg-sky-50 text-sky-700 border-sky-200",
};

export default function EventsPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const rawEvents = useCmsData<any[]>("events", []);
  const events = Array.isArray(rawEvents) ? rawEvents : [];

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Events & Outreach"
        title="Seminars & Events"
        subtitle="Guest seminars, special lectures, moot court training, Law Day and Human Rights Day programmes at Annai College of Law."
      />

      <section className="py-16 bg-[#F8F6F0] flex-grow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((evt, idx) => {
            const images = Array.isArray(evt.images) ? evt.images.filter((i: any) => i?.src) : [];
            const cover = images[0];
            const status = typeof evt.status === "string" ? evt.status : "";
            const statusClass = EVENT_STATUS_STYLES[status.toLowerCase()] || EVENT_STATUS_STYLES.upcoming;
            const href = `/events/${encodeURIComponent(evt.id || String(idx))}`;

            return (
              <Link
                key={evt.id || idx}
                href={href}
                className="group bg-white border border-[#E5E0D8] rounded-xl shadow-sm hover:border-[#C5A059] hover:-translate-y-1 hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-[#1B315B] overflow-hidden">
                  {cover ? (
                    <img
                      src={cover.src}
                      alt={cover.caption || evt.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#C5A059]/60">
                      <Calendar className="w-12 h-12" />
                    </div>
                  )}
                  <div className="absolute top-3 left-3 w-14 h-16 rounded-lg bg-[#1B315B]/95 text-white flex flex-col items-center justify-center border border-[#C5A059]/50 shadow">
                    <span className="text-[10px] font-bold text-[#C5A059] uppercase">{evt.month}</span>
                    <span className="text-base font-bold font-serif leading-none">{evt.day}</span>
                  </div>
                  {images.length > 1 && (
                    <span className="absolute bottom-3 right-3 text-[10px] font-bold text-white bg-black/60 px-2 py-1 rounded flex items-center gap-1">
                      <ImageIcon className="w-3 h-3" /> {images.length} photos
                    </span>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] uppercase font-bold text-[#C5A059] bg-[#FAF8F5] px-2.5 py-0.5 rounded border border-[#E5E0D8]">
                      {evt.category || "Event"}
                    </span>
                    {status && (
                      <span className={`text-[10px] uppercase font-bold px-2.5 py-0.5 rounded border ${statusClass}`}>
                        {status}
                      </span>
                    )}
                  </div>

                  <h2 className="text-lg font-bold font-serif text-[#1B315B] leading-snug group-hover:text-[#C5A059] transition-colors">
                    {evt.title}
                  </h2>

                  <div className="space-y-1 text-xs text-[#64748B]">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
                      {evt.date || `${evt.day || ""} ${evt.month || ""}`}
                      {evt.time && (
                        <>
                          <Clock className="w-3.5 h-3.5 text-[#C5A059] ml-2" /> {evt.time}
                        </>
                      )}
                    </span>
                    {evt.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#C5A059]" /> {evt.location}
                      </span>
                    )}
                  </div>

                  {evt.description && (
                    <p className="text-xs text-[#64748B] leading-relaxed line-clamp-3">{evt.description}</p>
                  )}

                  <span className="mt-auto pt-2 text-xs font-bold text-[#1B315B] flex items-center gap-1 group-hover:gap-2 transition-all">
                    View details <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <Footer onOpenApplyModal={() => setIsApplyModalOpen(true)} />
      <ApplyModal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} />
      <SearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
      <FloatingActionButtons onOpenApplyModal={() => setIsApplyModalOpen(true)} />
    </div>
  );
}
