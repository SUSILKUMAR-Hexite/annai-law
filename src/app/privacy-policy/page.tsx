"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import {
  ShieldCheck,
  Lock,
  Eye,
  Database,
  UserCheck,
  FileCheck2,
  Mail,
  ChevronRight,
  Server
} from "lucide-react";

export default function PrivacyPolicyPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Legal & Compliance"
        title="Privacy Policy"
        subtitle="Official privacy statement outlining how Annai College of Law collects, safeguards, and processes applicant and student information."
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          {/* Privacy Commitment Banner */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold text-[#C5A059] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" /> Data Protection Commitment
            </div>
            <h2 className="text-2xl font-bold font-serif text-[#1B315B]">
              Institutional Privacy & Data Governance Statement
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              At Annai College of Law (Annai Educational and Charitable Trust), we are deeply committed to protecting 
              the personal privacy, confidential data, and sensitive academic records of our prospective applicants, 
              enrolled law students, alumni, faculty, and website visitors. This policy outlines how information 
              submitted through our online application portal, enquiry forms, and campus records is collected, 
              stored, and processed in strict compliance with the Information Technology Act, 2000, and applicable 
              data protection principles in India.
            </p>
          </div>

          {/* Section 1: Information Collected */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3 flex items-center gap-2">
              <Database className="w-5 h-5 text-[#C5A059]" />
              <span>1. Information We Collect</span>
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-[#64748B] leading-relaxed">
              <p>
                When you interact with our website, apply for admission, or submit an enquiry, we may collect the following data:
              </p>
              <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs text-[#1B315B]">
                <li><strong>Personal Identity:</strong> Full name, date of birth, gender, nationality, and category (for statutory quota compliance).</li>
                <li><strong>Contact Coordinates:</strong> Mobile telephone number, active email address, and permanent residential address.</li>
                <li><strong>Academic Credentials:</strong> Secondary school (10th/SSLC) marks, higher secondary (12th/HSC) marks, degree transcripts, passing years, and institutions attended.</li>
                <li><strong>Admission Application Data:</strong> Choice of programme (5-Year B.A. LL.B. or 3-Year LL.B.), counseling preferences, and scholarship eligibility documentation.</li>
                <li><strong>Technical Usage Data:</strong> Browser type, operating system, IP address, and anonymized access analytics collected through security logs.</li>
              </ul>
            </div>
          </div>

          {/* Section 2: Purpose and Usage */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3 flex items-center gap-2">
              <Eye className="w-5 h-5 text-[#C5A059]" />
              <span>2. Purpose & Legitimate Use of Data</span>
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-[#64748B] leading-relaxed">
              <p>
                The information collected is used solely for legitimate educational, regulatory, and administrative operations:
              </p>
              <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs text-[#1B315B]">
                <li>Evaluating admission eligibility against Bar Council of India (BCI) and TNDALU regulatory benchmarks.</li>
                <li>Issuing admission offers, provisional allotment orders, and official correspondence.</li>
                <li>Processing government post-matric scholarship applications and merit concession verification.</li>
                <li>Responding to prospective student enquiries submitted via our contact desks.</li>
                <li>Maintaining statutory enrollment registers and permanent university academic transcripts.</li>
              </ul>
            </div>
          </div>

          {/* Section 3: Non-Disclosure & Confidentiality */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3 flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#C5A059]" />
              <span>3. Data Sharing & Non-Disclosure Guarantee</span>
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-[#64748B] leading-relaxed">
              <p>
                <strong>Zero Commercial Monetization:</strong> Annai College of Law strictly does NOT sell, lease, 
                rent, or trade applicant contact details or student personal records to third-party commercial marketing 
                agencies or external advertisers under any circumstances.
              </p>
              <p>
                <strong>Statutory Sharing:</strong> Data is disclosed only to recognized statutory and regulatory 
                authorities—specifically the Tamil Nadu Dr. Ambedkar Law University, the Bar Council of India, state 
                government scholarship portals, and competent judicial bodies when required by law.
              </p>
            </div>
          </div>

          {/* Section 4: Data Security and Safeguards */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3 flex items-center gap-2">
              <Server className="w-5 h-5 text-[#C5A059]" />
              <span>4. Data Security & Storage Safeguards</span>
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-[#64748B] leading-relaxed">
              <p>
                We employ industry-standard administrative, physical, and digital safeguards to prevent unauthorized access, 
                accidental alteration, disclosure, or destruction of personal data. 
              </p>
              <p>
                All online application transmissions are protected with SSL/TLS encryption. Internal administrative database 
                access is restricted strictly to authorized admissions officers and university coordinators protected by 
                multi-factor authentication and role-based access controls.
              </p>
            </div>
          </div>

          {/* Section 5: Student Rights & Grievance Contact */}
          <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1B315B] uppercase tracking-wider">
              <Mail className="w-4 h-4 text-[#C5A059]" /> Data Protection Officer & Grievance Redressal
            </div>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              Applicants and students possess the right to review, rectify, or request updates to their submitted personal 
              records. For data privacy inquiries, record correction, or questions regarding our information practices, please 
              contact:
            </p>
            <div className="pt-2 text-xs space-y-1 text-[#1B315B]">
              <div><strong>Grievance & Privacy Officer:</strong> Administrative Registrar, Annai College of Law</div>
              <div><strong>Email:</strong> <a href="mailto:admission@annaicollege.com" className="text-[#C5A059] hover:underline">admission@annaicollege.com</a></div>
              <div><strong>Postal Address:</strong> Annai College of Law, Kumbakonam, Thanjavur District, Tamil Nadu, India</div>
            </div>
          </div>

          {/* Related Links */}
          <div className="bg-white p-8 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#1B315B]">
              Related Institutional Policies
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/terms"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Terms & Conditions</span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#C5A059]" />
              </Link>
              <Link
                href="/admissions/process"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Admission Process & Verification</span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#C5A059]" />
              </Link>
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
