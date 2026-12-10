"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { Mail, MapPin, Phone, UserCheck } from "lucide-react";
import { DisclosureNotice, RelatedPages, SectionHeading } from "@/components/DisclosureBlocks";

type Officer = {
  designation: string;
  short: string;
  name: string;
  role: string;
  address: string;
  phones: string[];
  emails: string[];
};

const OFFICERS: Officer[] = [
  {
    designation: "First Appellate Authority",
    short: "FAA",
    name: "Prof. (Dr.) P. Sangili Kannan, M.L., Ph.D.",
    role: "Principal, Annai College of Law",
    address: "Principal's Chamber, Annai College of Law, Anakudi Road, Kovilacheri, Kumbakonam, Thanjavur Dist.",
    phones: ["+91 99441 44645"],
    emails: ["law@annaicollege.com"],
  },
  {
    designation: "Public Information Officer",
    short: "PIO",
    name: "Mr. Suresh K",
    role: "Administrative Officer",
    address: "Administrative Office, Annai College of Law, Anakudi Road, Kovilacheri, Kumbakonam, Thanjavur Dist.",
    phones: ["+91 94426 28955"],
    emails: ["law@annaicollege.com", "admission@annaicollege.com"],
  },
  {
    designation: "Assistant Public Information Officer",
    short: "APIO",
    name: "Mr. R. Nivas",
    role: "Office Superintendent",
    address: "Annai College of Law, Kumbakonam",
    phones: ["+91 99441 44645"],
    emails: [],
  },
];

const telHref = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;

export default function RtiPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Public Information"
        title="Right to Information (RTI)"
        subtitle="Public Information Officer, First Appellate Authority and statutory RTI declarations of Annai College of Law."
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] grow">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <DisclosureNotice
            item={13}
            requirement="PIO for RTI / RTI declarations / Nodal Officer for Mudhalvarin Mugavari Petitions, etc."
          />

          <div className="space-y-5">
            <SectionHeading id="officers">Designated RTI Officers</SectionHeading>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Citizens seeking information regarding Annai College of Law may contact the designated Public Information
              Officer (PIO) or First Appellate Authority below:
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {OFFICERS.map((o) => (
                <div key={o.short} className="bg-white border border-[#E5E0D8] rounded-2xl shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-[#1B315B] text-white px-5 py-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#C5A059]">Statutory Designation</p>
                    <p className="font-bold font-serif leading-snug">
                      {o.designation} <span className="text-[#C5A059]">({o.short})</span>
                    </p>
                  </div>
                  <div className="p-5 space-y-4 flex-1 text-sm">
                    <div className="flex gap-3">
                      <UserCheck className="w-5 h-5 text-[#C5A059] shrink-0" />
                      <div>
                        <p className="font-bold text-[#1B315B]">{o.name}</p>
                        <p className="text-xs text-[#64748B]">{o.role}</p>
                      </div>
                    </div>
                    <div className="flex gap-3 text-[#475569]">
                      <MapPin className="w-5 h-5 text-[#C5A059] shrink-0" />
                      <p className="leading-relaxed">{o.address}</p>
                    </div>
                    {o.phones.map((p) => (
                      <a key={p} href={telHref(p)} className="flex gap-3 text-[#1B315B] font-semibold hover:text-[#C5A059]">
                        <Phone className="w-5 h-5 text-[#C5A059] shrink-0" /> {p}
                      </a>
                    ))}
                    {o.emails.map((e) => (
                      <a key={e} href={`mailto:${e}`} className="flex gap-3 text-[#1B315B] font-semibold hover:text-[#C5A059] break-all">
                        <Mail className="w-5 h-5 text-[#C5A059] shrink-0" /> {e}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <RelatedPages
            links={[
              { href: "/governance/committees", label: "Statutory Committees" },
              { href: "/academics/examinations", label: "Examinations & Results" },
              { href: "/contact", label: "Contact" },
            ]}
          />
        </div>
      </section>

      <Footer onOpenApplyModal={() => setIsApplyModalOpen(true)} />
      <ApplyModal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} />
      <SearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
      <FloatingActionButtons onOpenApplyModal={() => setIsApplyModalOpen(true)} />
    </div>
  );
}
