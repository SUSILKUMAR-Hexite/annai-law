"use client";

import React from "react";
import { Phone } from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

interface FloatingActionButtonsProps {
  onOpenApplyModal?: () => void;
}

export default function FloatingActionButtons({ onOpenApplyModal }: FloatingActionButtonsProps) {
  const site = useCmsData<any>("site");
  const rawPhone = site?.contactInfo?.phone || "9944144645, 9442628955";
  const primaryPhone = rawPhone.split(",")[0].trim();
  const cleanPhone = primaryPhone.replace(/[^0-9]/g, "");

  return (
    <aside
      aria-label="Contact and Chat options"
      className="fixed bottom-6 right-5 sm:right-6 z-50 flex flex-col items-end gap-3 pointer-events-auto select-none"
    >
      {/* 1. WhatsApp Button (Placed First) */}
      <a
        href={`https://wa.me/${cleanPhone}?text=Hello%20Annai%20College%20of%20Law,%20I%20want%20to%20enquire%20about%20admissions.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Annai College of Law on WhatsApp"
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center justify-center hover:scale-105 hover:bg-[#20ba5a] transition-all duration-200 group relative border border-white/20"
      >
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 fill-white"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"
          />
        </svg>
        {/* Tooltip */}
        <span className="absolute right-full mr-3 px-2.5 py-1 bg-[#1B315B] text-[#25D366] text-[11px] font-bold uppercase tracking-wider rounded-md shadow-lg border border-[#25D366]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap hidden sm:block">
          WhatsApp
        </span>
      </a>

      {/* 2. Call Button (Placed Below WhatsApp) */}
      <a
        href={`tel:${primaryPhone.replace(/[^0-9+]/g, "")}`}
        aria-label={`Call Annai College of Law: ${primaryPhone}`}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1B315B] text-white border-2 border-[#C5A059] shadow-2xl flex items-center justify-center hover:scale-105 hover:bg-[#264275] transition-all duration-200 group relative"
      >
        <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-[#C5A059]" />
        {/* Tooltip */}
        <span className="absolute right-full mr-3 px-2.5 py-1 bg-[#1B315B] text-[#C5A059] text-[11px] font-bold uppercase tracking-wider rounded-md shadow-lg border border-[#C5A059]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap hidden sm:block">
          Call Us
        </span>
      </a>
    </aside>
  );
}
