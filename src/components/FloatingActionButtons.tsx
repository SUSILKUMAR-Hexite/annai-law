"use client";

import React from "react";
import { Phone, MessageSquare, Send } from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

interface FloatingActionButtonsProps {
  onOpenApplyModal: () => void;
}

export default function FloatingActionButtons({ onOpenApplyModal }: FloatingActionButtonsProps) {
  const site = useCmsData<any>("site");
  const rawPhone = site?.contactInfo?.phone || "9944144645, 9442628955";
  const primaryPhone = rawPhone.split(",")[0].trim();
  const cleanPhone = primaryPhone.replace(/[^0-9]/g, "");

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0B132B] border-t border-[#C5A059]/40 shadow-2xl">
      <div className="max-w-7xl mx-auto grid grid-cols-3 divide-x divide-slate-800 text-xs">
        {/* Column 1: CALL */}
        <a
          href={`tel:${primaryPhone.replace(/[^0-9+]/g, "")}`}
          className="flex items-center justify-center gap-2 py-3 bg-[#0B132B] text-slate-200 hover:text-[#C5A059] font-bold tracking-widest uppercase transition"
        >
          <Phone className="w-4 h-4 text-[#C5A059]" />
          <span>CALL</span>
        </a>

        {/* Column 2: WHATSAPP */}
        <a
          href={`https://wa.me/${cleanPhone}?text=Hello%20Annai%20College%20of%20Law,%20I%20want%20to%20enquire%20about%20admissions.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3 bg-[#0B132B] text-slate-200 hover:text-[#C5A059] font-bold tracking-widest uppercase transition"
        >
          <MessageSquare className="w-4 h-4 text-[#C5A059]" />
          <span>WHATSAPP</span>
        </a>

        {/* Column 3: APPLY NOW */}
        <button
          type="button"
          onClick={onOpenApplyModal}
          className="npfWidgetButton npfWidget-d42233417c945f8b51ec2c32bdf74b76 flex items-center justify-center gap-2 py-3 bg-[#C5A059] text-white hover:bg-[#B38F4D] font-bold tracking-widest uppercase transition"
        >
          <Send className="w-4 h-4" />
          <span>APPLY NOW</span>
        </button>
      </div>
    </div>
  );
}
