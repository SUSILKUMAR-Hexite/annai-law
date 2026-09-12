"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

interface SubpageHeaderBannerProps {
  title: string;
  subtitle?: string;
  category?: string;
}

export default function SubpageHeaderBanner({
  title,
  subtitle,
  category,
}: SubpageHeaderBannerProps) {
  return (
    <section className="bg-[#1B315B] text-white py-12 sm:py-16 border-b-2 border-[#C5A059] shadow-inner relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
        {/* Clean Breadcrumbs Bar */}
        <div className="flex items-center justify-end text-[11px] text-slate-300 font-medium pb-2 border-b border-white/10 reveal-fade-up">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-[#C5A059] transition flex items-center gap-1">
              <Home className="w-3 h-3 text-[#C5A059]" /> Home
            </Link>
            <span>/</span>
            <span className="text-[#C5A059] font-bold">{title}</span>
          </div>
        </div>

        {/* Banner Hero Copy */}
        <div className="text-center max-w-3xl mx-auto space-y-3 pt-2">
          {category && (
            <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest bg-[#122342] px-3 py-1 rounded border border-[#C5A059]/30 inline-block reveal-fade-up">
              {category}
            </span>
          )}
          <h1 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight reveal-fade-up delay-100">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed reveal-fade-up delay-200">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
