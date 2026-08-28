"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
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

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "General Enquiry",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const handleSubmitEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setSubmittedSuccess(true);
        setFormData({ name: "", phone: "", email: "", subject: "General Enquiry", message: "" });
      }
    } catch (err) {
      console.error("Enquiry submission error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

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
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans">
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
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Details Card */}
            <div className="bg-white p-8 rounded-xl border border-[#E5E0D8] space-y-6 shadow-sm">
              <h2 className="text-xl font-bold font-serif text-[#0B132B] border-b border-[#E5E0D8] pb-3">
                Admissions & Administrative Desk
              </h2>
              <div className="space-y-4 text-sm text-[#64748B]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-[#0B132B] uppercase">Phone Hotline</span>
                    <div className="flex flex-wrap gap-2 text-base font-bold text-[#0B132B]">
                      {phoneNumbers.map((p: string, i: number) => (
                        <React.Fragment key={p}>
                          {i > 0 && <span className="text-[#64748B] font-normal">,</span>}
                          <a href={`tel:${p.replace(/[^0-9+]/g, "")}`} className="hover:text-[#C5A059]">
                            {p}
                          </a>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-[#0B132B] uppercase">Email Address</span>
                    <a href={`mailto:${email}`} className="hover:text-[#C5A059] font-medium text-[#0B132B]">
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-[#0B132B] uppercase">Campus Address</span>
                    <span className="text-[#0B132B] font-medium leading-relaxed">{contact?.address}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => setIsApplyModalOpen(true)}
                  className="gold-btn w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-md"
                >
                  Open Online Admission Application
                </button>
              </div>
            </div>

            {/* Quick Enquiry Form */}
            <div className="bg-white p-8 rounded-xl border border-[#E5E0D8] shadow-sm">
              <h2 className="text-xl font-bold font-serif text-[#0B132B] mb-2">Send an Enquiry</h2>
              <p className="text-xs text-[#64748B] mb-6">Have questions regarding eligibility, hostel, or fees? Send us a message.</p>

              {submittedSuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-xl text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="font-bold text-sm">Enquiry Submitted Successfully!</h3>
                  <p className="text-xs text-emerald-700">
                    Thank you for contacting Annai College of Law. Your enquiry has been received and our team will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmittedSuccess(false)}
                    className="text-xs text-emerald-800 underline font-bold"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitEnquiry} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[#0B132B] font-bold mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl text-[#0B132B] focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#0B132B] font-bold mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl text-[#0B132B] focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                    <div>
                      <label className="block text-[#0B132B] font-bold mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="ramesh@example.com"
                        className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl text-[#0B132B] focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#0B132B] font-bold mb-1">Subject</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. 5-Year B.A. LL.B. Fee Structure Enquiry"
                      className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl text-[#0B132B] focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[#0B132B] font-bold mb-1">Your Message *</label>
                    <textarea
                      required
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Type your enquiry message here..."
                      className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl text-[#0B132B] focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="navy-btn w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                  </button>
                </form>
              )}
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
