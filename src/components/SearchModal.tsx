"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, X, BookOpen, GraduationCap, Scale, ArrowRight } from "lucide-react";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_SEARCH_ITEMS = [
  { title: "B.A., LL.B. — 5 Year Integrated", category: "Courses", link: "/courses/ba-llb-honours" },
  { title: "LL.B. (Three Year Degree)", category: "Courses", link: "/courses/llb-three-year" },
  { title: "Eligibility Requirements 2026-27", category: "Admissions", link: "/admissions/eligibility" },
  { title: "Tuition & Fee Structure", category: "Admissions", link: "/admissions/fees" },
  { title: "Moot Court Hall & Advocacy Training", category: "Campus", link: "/campus/moot-court" },
  { title: "Law Library & Digital Hub", category: "Campus", link: "/campus/library" },
  { title: "Legal Aid Cell Activities", category: "Community", link: "/legal-aid" },
  { title: "Examinations, Exam Fee, Condonation & Results", category: "Academics", link: "/academics/examinations" },
  { title: "Anti-Ragging, ICC (POSH) & Grievance Redressal Committees", category: "Governance", link: "/governance/committees" },
  { title: "Submit a Student Grievance (online form)", category: "Governance", link: "/governance/student-grievance" },
  { title: "RTI – Public Information Officer & Appellate Authority", category: "Public Information", link: "/public-information/rti" },
  { title: "VOX Humanitas – Human Rights Day 2026", category: "Events", link: "/events" },
  { title: "National Law Day Program 2026", category: "Events", link: "/events" },
  { title: "Moot Court Training Program", category: "Events", link: "/events" },
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");

  if (!isOpen) return null;

  const filteredItems = query
    ? QUICK_SEARCH_ITEMS.filter((item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
    )
    : QUICK_SEARCH_ITEMS.slice(0, 5);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] border border-[#E5E0D8] rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden text-[#1B315B]">
        {/* Search Bar Input */}
        <div className="p-4 bg-[#1B315B] flex items-center gap-3 border-b border-amber-600/30">
          <Search className="w-5 h-5 text-[#C5A059] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses, eligibility, moot court, fees..."
            className="w-full bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none"
          />
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center transition shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Tag Shortcuts */}
        <div className="p-3 bg-white border-b border-[#E5E0D8] flex items-center gap-2 flex-wrap text-xs text-[#64748B]">
          <span className="font-semibold text-[#1B315B]">Popular:</span>
          {["BA LLB", "Eligibility", "Fees", "Moot Court", "Legal Aid"].map((tag, i) => (
            <button
              key={i}
              onClick={() => setQuery(tag)}
              className="px-2.5 py-1 bg-[#F8F6F0] hover:bg-[#E5E0D8] text-[#1B315B] rounded font-medium text-[11px] transition"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="p-4 max-h-96 overflow-y-auto space-y-2 text-xs">
          {filteredItems.length === 0 ? (
            <p className="text-center text-slate-500 py-8">No matching pages found for "{query}"</p>
          ) : (
            filteredItems.map((item, idx) => (
              <Link
                key={idx}
                href={item.link}
                onClick={onClose}
                className="flex items-center justify-between p-3 bg-white hover:bg-[#F4ECE0] rounded-xl border border-[#E5E0D8] transition group"
              >
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C5A059] block">
                    {item.category}
                  </span>
                  <h4 className="font-bold text-[#1B315B] group-hover:text-[#8C6621]">
                    {item.title}
                  </h4>
                </div>
                <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 transition" />
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
