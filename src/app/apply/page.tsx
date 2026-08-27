"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import NPFInlineForm from "@/components/NPFInlineForm";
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

      <section className="py-12 sm:py-16 bg-[#F8F6F0] flex-grow">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

          {/* Official NoPaperForms Online Admission Portal */}
          <div className="space-y-4">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0B132B]">
                Online Application Form
              </h2>
              <p className="text-xs text-[#64748B]">
                Official Admission Desk powered by NoPaperForms. Fill out the complete application form below.
              </p>
            </div>

            <NPFInlineForm height="720px" />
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
