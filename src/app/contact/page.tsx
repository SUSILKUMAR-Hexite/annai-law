"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { Phone, Mail, MapPin } from "lucide-react";
import siteData from "@/data/site.json";
import { useCmsData } from "@/hooks/useCmsData";

export default function ContactPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const site = useCmsData("site", siteData);
  const contact = site.contactInfo;

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Get In Touch"
        title="Contact & Admissions Desk"
        subtitle="Reach out to Annai College of Law for admission enquiries, campus visits, and academic guidance."
      />

      <section className="py-16 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white p-8 rounded-xl border border-[#E5E0D8] grid grid-cols-1 md:grid-cols-2 gap-8 shadow-sm">
            <div className="space-y-4">
              <h2 className="text-xl font-bold font-serif text-[#0B132B]">Admissions Desk</h2>
              <div className="space-y-3 text-xs text-[#64748B]">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C5A059]" />
                  <a href={`tel:${contact?.phone}`} className="hover:text-[#C5A059] font-bold text-[#0B132B]">
                    {contact?.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C5A059]" />
                  <a href={`mailto:${contact?.email}`} className="hover:text-[#C5A059]">
                    {contact?.email}
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <span>{contact?.address}</span>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <button
                onClick={() => setIsApplyModalOpen(true)}
                className="gold-btn w-full py-3 rounded text-xs font-bold uppercase tracking-wider shadow"
              >
                Submit Admission Enquiry
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer onOpenApplyModal={() => setIsApplyModalOpen(true)} />
      <ApplyModal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} />
      <SearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
      <FloatingActionButtons onOpenApplyModal={() => setIsApplyModalOpen(true)} />
    </div>
  );
}
