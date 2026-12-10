"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import {
  ArrowLeft,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Home,
  MapPin,
  Mic,
  X,
} from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

type EventImage = { src: string; caption?: string };

const STATUS_STYLES: Record<string, string> = {
  completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  ongoing: "bg-amber-50 text-amber-700 border-amber-200",
  upcoming: "bg-sky-50 text-sky-700 border-sky-200",
};

export default function EventDetailPage() {
  const params = useParams();
  const eventId = decodeURIComponent((params?.id as string) || "");

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const rawEvents = useCmsData<any[]>("events", []);
  const events = Array.isArray(rawEvents) ? rawEvents : [];
  const eventIdx = events.findIndex((e, i) => (e.id || String(i)) === eventId);
  const evt = eventIdx >= 0 ? events[eventIdx] : null;

  const images: EventImage[] = evt && Array.isArray(evt.images) ? evt.images.filter((i: any) => i?.src) : [];
  const speakers: { name: string; role?: string }[] = evt && Array.isArray(evt.speakers) ? evt.speakers : [];
  const highlights: string[] = evt && Array.isArray(evt.highlights) ? evt.highlights : [];
  const status = evt && typeof evt.status === "string" ? evt.status : "";
  const statusClass = STATUS_STYLES[status.toLowerCase()] || STATUS_STYLES.upcoming;

  const prevEvt = eventIdx > 0 ? events[eventIdx - 1] : null;
  const nextEvt = eventIdx >= 0 && eventIdx < events.length - 1 ? events[eventIdx + 1] : null;

  useEffect(() => {
    if (evt?.title) document.title = `${evt.title} | Events | Annai College of Law`;
  }, [evt?.title]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") setLightboxIndex((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setLightboxIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, images.length]);

  const eventHref = (e: any) => `/events/${encodeURIComponent(e.id || String(events.indexOf(e)))}`;

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      {/* Hero */}
      <section className="relative bg-[#0B132B] text-white py-12 sm:py-16 border-b-2 border-[#C5A059] overflow-hidden">
        {images[0] && (
          <img
            src={images[0].src}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/80 to-[#0B132B]/60" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <nav className="flex items-center gap-1.5 text-xs text-white/70">
            <Link href="/" className="hover:text-[#C5A059] flex items-center gap-1">
              <Home className="w-3.5 h-3.5" /> Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/events" className="hover:text-[#C5A059]">Events</Link>
            {evt && (
              <>
                <ChevronRight className="w-3 h-3" />
                <span className="text-white/90 line-clamp-1">{evt.title}</span>
              </>
            )}
          </nav>

          {evt ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] uppercase font-bold text-[#C5A059] bg-white/10 px-2.5 py-0.5 rounded border border-[#C5A059]/40">
                  {evt.category || "Event"}
                </span>
                {status && (
                  <span className={`text-[10px] uppercase font-bold px-2.5 py-0.5 rounded border ${statusClass}`}>
                    {status}
                  </span>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif leading-tight">{evt.title}</h1>
              {evt.subtitle && <p className="text-lg text-[#C5A059] font-medium">{evt.subtitle}</p>}
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#C5A059]" />
                  {evt.date || `${evt.day || ""} ${evt.month || ""}`}
                </span>
                {evt.time && (
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#C5A059]" /> {evt.time}
                  </span>
                )}
                {evt.location && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#C5A059]" /> {evt.location}
                  </span>
                )}
              </div>
            </>
          ) : (
            <h1 className="text-3xl sm:text-4xl font-bold font-serif">Event not found</h1>
          )}
        </div>
      </section>

      <section className="py-14 flex-grow">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {!evt ? (
            <div className="bg-white border border-[#E5E0D8] rounded-xl p-8 text-center space-y-4">
              <p className="text-[#64748B]">This event may have been moved or removed.</p>
              <Link href="/events" className="gold-btn inline-flex items-center gap-2 px-5 py-2.5 rounded text-sm font-bold">
                <ArrowLeft className="w-4 h-4" /> Back to all events
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main content */}
              <div className="lg:col-span-2 space-y-8">
                {evt.description && (
                  <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8 space-y-3">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">About the event</h2>
                    <p className="text-[15px] text-[#475569] leading-relaxed whitespace-pre-line">{evt.description}</p>
                  </div>
                )}

                {highlights.length > 0 && (
                  <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8 space-y-4">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">Programme highlights</h2>
                    <ul className="space-y-3">
                      {highlights.map((h, i) => (
                        <li key={i} className="flex gap-3 text-[15px] text-[#475569] leading-relaxed">
                          <span className="mt-2 w-2 h-2 rounded-full bg-[#C5A059] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {images.length > 0 && (
                  <div className="space-y-4">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                      Photo gallery ({images.length})
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {images.map((img, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setLightboxIndex(i)}
                          className="group text-left bg-white border border-[#E5E0D8] rounded-xl overflow-hidden hover:border-[#C5A059] transition"
                        >
                          <div className="aspect-[4/3] overflow-hidden bg-[#FAF8F5]">
                            <img
                              src={img.src}
                              alt={img.caption || evt.title}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          {img.caption && <p className="px-4 py-2.5 text-xs font-medium text-[#64748B]">{img.caption}</p>}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <aside className="space-y-6">
                <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 space-y-4">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">Event details</h2>
                  <dl className="space-y-3 text-sm">
                    <div>
                      <dt className="text-[11px] uppercase font-bold text-[#64748B]">Date</dt>
                      <dd className="font-semibold">{evt.date || `${evt.day || ""} ${evt.month || ""}`}</dd>
                    </div>
                    {evt.time && (
                      <div>
                        <dt className="text-[11px] uppercase font-bold text-[#64748B]">Time</dt>
                        <dd className="font-semibold">{evt.time}</dd>
                      </div>
                    )}
                    {evt.location && (
                      <div>
                        <dt className="text-[11px] uppercase font-bold text-[#64748B]">Venue</dt>
                        <dd className="font-semibold">{evt.location}</dd>
                      </div>
                    )}
                    {evt.category && (
                      <div>
                        <dt className="text-[11px] uppercase font-bold text-[#64748B]">Type</dt>
                        <dd className="font-semibold">{evt.category}</dd>
                      </div>
                    )}
                  </dl>
                </div>

                {speakers.length > 0 && (
                  <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 space-y-4">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-[#C5A059] flex items-center gap-1.5">
                      <Mic className="w-3.5 h-3.5" /> Speakers & guests
                    </h2>
                    <div className="space-y-3">
                      {speakers.map((s, i) => (
                        <div key={i} className="border-l-2 border-[#C5A059] pl-3">
                          <p className="text-sm font-bold">{s.name}</p>
                          {s.role && <p className="text-xs text-[#64748B]">{s.role}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Link
                  href="/events"
                  className="flex items-center justify-center gap-2 bg-[#1B315B] text-white rounded-xl px-5 py-3 text-sm font-bold hover:bg-[#13244a] transition"
                >
                  <ArrowLeft className="w-4 h-4" /> All events
                </Link>
              </aside>
            </div>
          )}

          {/* Previous / next */}
          {evt && (prevEvt || nextEvt) && (
            <div className="mt-12 pt-8 border-t border-[#E5E0D8] grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevEvt ? (
                <Link
                  href={eventHref(prevEvt)}
                  className="group bg-white border border-[#E5E0D8] rounded-xl p-5 hover:border-[#C5A059] transition"
                >
                  <span className="text-[10px] uppercase font-bold text-[#64748B] flex items-center gap-1">
                    <ChevronLeft className="w-3.5 h-3.5" /> Newer event
                  </span>
                  <p className="mt-1 font-bold font-serif group-hover:text-[#C5A059] transition-colors">{prevEvt.title}</p>
                </Link>
              ) : (
                <span />
              )}
              {nextEvt && (
                <Link
                  href={eventHref(nextEvt)}
                  className="group bg-white border border-[#E5E0D8] rounded-xl p-5 hover:border-[#C5A059] transition sm:text-right"
                >
                  <span className="text-[10px] uppercase font-bold text-[#64748B] flex items-center gap-1 sm:justify-end">
                    Earlier event <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                  <p className="mt-1 font-bold font-serif group-hover:text-[#C5A059] transition-colors">{nextEvt.title}</p>
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && images[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white"
            aria-label="Close"
          >
            <X className="w-7 h-7" />
          </button>
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + images.length) % images.length);
                }}
                className="absolute left-2 sm:left-6 text-white/80 hover:text-white p-2"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-9 h-9" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % images.length);
                }}
                className="absolute right-2 sm:right-6 text-white/80 hover:text-white p-2"
                aria-label="Next photo"
              >
                <ChevronRight className="w-9 h-9" />
              </button>
            </>
          )}
          <figure className="max-w-5xl w-full space-y-2" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[lightboxIndex].src}
              alt={images[lightboxIndex].caption || ""}
              className="w-full max-h-[82vh] object-contain rounded"
            />
            <figcaption className="text-center text-sm text-white/80">
              {images[lightboxIndex].caption}
              {images.length > 1 && (
                <span className="ml-2 text-white/50">
                  {lightboxIndex + 1} / {images.length}
                </span>
              )}
            </figcaption>
          </figure>
        </div>
      )}

      <Footer onOpenApplyModal={() => setIsApplyModalOpen(true)} />
      <ApplyModal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} />
      <SearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
      <FloatingActionButtons onOpenApplyModal={() => setIsApplyModalOpen(true)} />
    </div>
  );
}
