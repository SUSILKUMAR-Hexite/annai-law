"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import NPFInlineForm from "@/components/NPFInlineForm";
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";
import { JsonLd } from "@/components/JsonLd";

export default function ContactPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const site = useCmsData<any>("site");
  const contact = site?.contactInfo || {};
  const phoneRaw = contact?.phone || "9944144645, 9442628955";
  const phoneNumbers = phoneRaw.split(",").map((p: string) => p.trim());
  const email = contact?.email || "admission@annaicollege.com";
  const hours = contact?.hours || "Monday to Saturday, 9:30 AM – 5:00 PM IST";

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Annai College of Law",
    "description": "Official contact details, admissions helpline, email, and campus address for Annai College of Law, Kumbakonam.",
    "mainEntity": {
      "@type": "LocalBusiness",
      "name": "Annai College of Law",
      "telephone": phoneNumbers[0] || "+91 94422 55940",
      "email": email,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Annamalai Nagar, Kovilacheri",
        "addressLocality": "Kumbakonam",
        "addressRegion": "Tamil Nadu",
        "postalCode": "612503",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 10.9856,
        "longitude": 79.3906
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <JsonLd data={contactSchema} />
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Contact Details Card */}
            <div className="bg-white p-8 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
              <h2 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
                Admissions & Administrative Desk
              </h2>
              <div className="space-y-5 text-sm text-[#64748B]">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-[#1B315B] uppercase tracking-wider mb-0.5">Phone Helpline</span>
                    <div className="flex flex-wrap gap-2 text-base font-bold text-[#1B315B]">
                      {phoneNumbers.map((p: string, i: number) => (
                        <React.Fragment key={p}>
                          {i > 0 && <span className="text-[#64748B] font-normal">,</span>}
                          <a href={`tel:${p.replace(/[^0-9+]/g, "")}`} className="hover:text-[#C5A059] transition">
                            {p}
                          </a>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-[#1B315B] uppercase tracking-wider mb-0.5">Email Address</span>
                    <a href={`mailto:${email}`} className="hover:text-[#C5A059] font-bold text-base text-[#1B315B] transition">
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-[#1B315B] uppercase tracking-wider mb-0.5">Campus Address</span>
                    <span className="text-[#1B315B] font-medium leading-relaxed block">{contact?.address}</span>
                    <a
                      href="https://share.google/r6ki3KQQWa1tiEVIq"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#C5A059] hover:underline font-bold text-xs inline-flex items-center gap-1 mt-1"
                    >
                      View on Google Maps <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-[#1B315B] uppercase tracking-wider mb-0.5">Office Hours</span>
                    <span className="text-[#1B315B] font-medium leading-relaxed block">{hours}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E0D8]">
                <button
                  onClick={() => setIsApplyModalOpen(true)}
                  className="gold-btn w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-md"
                >
                  Open Online Application Pop-Up
                </button>
              </div>
            </div>

            {/* Embedded Admission Application Form */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] shadow-sm space-y-4">
              <div>
                <h2 className="text-xl font-bold font-serif text-[#1B315B]">Online Admission Application</h2>
                <p className="text-xs text-[#64748B] mt-1">
                  Submit your application details for B.A., LL.B. and 3-Year LL.B. degree programmes.
                </p>
              </div>
              <div className="border-t border-[#E5E0D8] pt-4">
                <NPFInlineForm height="620px" />
              </div>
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
