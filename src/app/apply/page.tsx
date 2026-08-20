"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { Send, CheckCircle2 } from "lucide-react";

export default function ApplyPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    course: "ba-llb-honours",
    city: "",
    marks: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Admissions Portal"
        title="Apply Online for Law Admission"
        subtitle="Submit your details for B.A., LL.B. (Hons.) 5-Year Integrated or LL.B. 3-Year Degree admission."
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="bg-white p-8 sm:p-12 rounded-2xl border border-[#E5E0D8] shadow-sm space-y-8">
            <div className="space-y-2 border-b border-[#E5E0D8] pb-6">
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0B132B]">
                Online Application Form
              </h2>
              <p className="text-xs text-[#64748B]">
                Fill out the candidate form below. Our admissions desk will contact you with fee details and document verification instructions.
              </p>
            </div>

            {submitted ? (
              <div className="bg-[#FAF8F5] p-8 rounded-xl border border-[#C5A059] text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#C5A059]/10 border border-[#C5A059] flex items-center justify-center mx-auto text-[#C5A059]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-serif text-[#0B132B]">
                  Thank you! Application Submitted.
                </h3>
                <p className="text-xs text-[#64748B] max-w-md mx-auto">
                  Your application has been received by the Annai College of Law Admissions Office. Our team will get in touch via phone and WhatsApp.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="gold-btn px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow mt-4"
                >
                  Submit Another Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0B132B] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl text-xs focus:outline-none focus:border-[#C5A059] transition"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0B132B] mb-2">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl text-xs focus:outline-none focus:border-[#C5A059] transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0B132B] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl text-xs focus:outline-none focus:border-[#C5A059] transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0B132B] mb-2">
                      Preferred Programme *
                    </label>
                    <select
                      value={formData.course}
                      onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl text-xs focus:outline-none focus:border-[#C5A059] transition"
                    >
                      <option value="ba-llb-honours">B.A., LL.B. (Hons.) — 5 Years</option>
                      <option value="llb-three-year">LL.B. (Three Year) — 3 Years</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0B132B] mb-2">
                      HSC / Degree Percentage *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 75%"
                      value={formData.marks}
                      onChange={(e) => setFormData({ ...formData, marks: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl text-xs focus:outline-none focus:border-[#C5A059] transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0B132B] mb-2">
                    City / Native District
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Kumbakonam, Thanjavur"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl text-xs focus:outline-none focus:border-[#C5A059] transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0B132B] mb-2">
                    Any Specific Queries / Comments
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us if you need hostel accommodation or scholarship info..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl text-xs focus:outline-none focus:border-[#C5A059] transition"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full gold-btn py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" /> Submit Admission Application
                </button>
              </form>
            )}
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
