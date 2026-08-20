"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";

export default function SitemapPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  const SITEMAP_SECTIONS = [
    {
      title: "About",
      links: [
        { name: "College Profile", href: "/about/college-profile" },
        { name: "Vision & Mission", href: "/about/vision-mission" },
        { name: "Management", href: "/about/management" },
        { name: "Principal's Message", href: "/about/principal-message" },
        { name: "Recognition & Affiliation", href: "/about/recognition-affiliation" },
      ],
    },
    {
      title: "Academics",
      links: [
        { name: "Courses", href: "/courses" },
        { name: "Research", href: "/academics/research" },
        { name: "Academic Calendar", href: "/academics/academic-calendar" },
      ],
    },
    {
      title: "Admissions",
      links: [
        { name: "Eligibility", href: "/admissions/eligibility" },
        { name: "Admission Process", href: "/admissions/process" },
        { name: "Fees", href: "/admissions/fees" },
        { name: "Documents", href: "/admissions/documents" },
        { name: "Scholarships", href: "/admissions/scholarships" },
      ],
    },
    {
      title: "Campus",
      links: [
        { name: "Library", href: "/campus/library" },
        { name: "Moot Court", href: "/campus/moot-court" },
        { name: "Classrooms", href: "/campus/classrooms" },
        { name: "Hostel", href: "/campus/hostel" },
        { name: "Sports", href: "/campus/sports" },
      ],
    },
    {
      title: "Student Life",
      links: [
        { name: "Clubs & Committees", href: "/student-life/clubs" },
        { name: "Seminars", href: "/student-life/seminars" },
        { name: "Legal Aid Cell", href: "/legal-aid" },
      ],
    },
    {
      title: "News & Events",
      links: [
        { name: "News", href: "/news" },
        { name: "Events", href: "/events" },
        { name: "Knowledge Center / Blog", href: "/blog" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Complete Site Index"
        title="Sitemap"
        subtitle="Annai College of Law • Official Navigation Directory"
      />

      <section className="py-16 bg-[#F8F6F0] flex-grow text-xs text-[#0B132B] max-w-6xl mx-auto px-4 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SITEMAP_SECTIONS.map((sec, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl border border-[#E5E0D8] space-y-4 shadow-sm">
              <h3 className="text-sm font-bold text-[#C5A059] border-b border-[#E5E0D8] pb-2 uppercase tracking-wider">
                {sec.title}
              </h3>
              <ul className="space-y-2.5">
                {sec.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <Link href={link.href} className="hover:text-[#C5A059] transition font-medium">
                      • {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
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
