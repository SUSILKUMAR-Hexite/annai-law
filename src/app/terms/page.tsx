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
  FileText,
  ShieldCheck,
  Scale,
  AlertCircle,
  GraduationCap,
  BookOpen,
  Mail,
  ChevronRight,
  Info
} from "lucide-react";

export default function TermsPage() {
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
        title="Terms & Conditions"
        subtitle="Comprehensive terms and statutory conditions governing institutional admissions, portal usage, and student conduct at Annai College of Law."
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          {/* Institutional Overview Notice */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold text-[#C5A059] uppercase tracking-wider">
              <Scale className="w-4 h-4" /> Official Regulatory Notice
            </div>
            <h2 className="text-2xl font-bold font-serif text-[#1B315B]">
              Institutional Framework & Regulatory Authority
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              Annai College of Law, Kumbakonam, functions under the Annai Educational and Charitable Trust. 
              The institution is approved by the Bar Council of India (BCI), New Delhi, and affiliated with 
              The Tamil Nadu Dr. Ambedkar Law University (TNDALU), Chennai. By accessing this official portal, 
              submitting online admission forms, or enrolling in academic programmes, applicants, students, 
              and guardians agree to be bound by the following institutional terms and statutory guidelines.
            </p>
          </div>

          {/* Section 1: Admissions & Eligibility */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[#C5A059]" />
              <span>1. Admission & Academic Eligibility</span>
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-[#64748B] leading-relaxed">
              <p>
                <strong>Merit and Statutory Standards:</strong> Admission to the 5-Year Integrated B.A. LL.B. and 
                3-Year LL.B. programmes is strictly regulated by Bar Council of India rules, University regulations, 
                and state government reservation policies.
              </p>
              <p>
                <strong>Verification of Original Credentials:</strong> Provisional admission granted online or on campus 
                remains conditional upon the submission and successful physical verification of original mark statements, 
                transfer certificates (TC), conduct certificates, and community certificates.
              </p>
              <p>
                <strong>Cancellation for Discrepancies:</strong> If any information, certificate, or credential submitted 
                by a candidate is found to be fraudulent, forged, or inaccurate, the institution reserves the immediate 
                right to cancel the admission and initiate appropriate legal proceedings.
              </p>
            </div>
          </div>

          {/* Section 2: Fee Regulations & Refund Policy */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#C5A059]" />
              <span>2. Tuition Fees & Financial Policy</span>
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-[#64748B] leading-relaxed">
              <p>
                <strong>Prescribed Schedules:</strong> Tuition and institutional fees are structured strictly in 
                accordance with notifications from the Tamil Nadu State Fee Fixation Committee and University norms.
              </p>
              <p>
                <strong>Zero Capitation Fee Policy:</strong> The college strictly prohibits and does not demand any capitation 
                fee or donation for admission. All payments must be made directly through authorized banking channels (NEFT, 
                RTGS, Demand Draft, or official campus accounts POS counter) against valid institutional receipts.
              </p>
              <p>
                <strong>Withdrawal and Refund:</strong> Fee refund requests upon voluntary withdrawal of admission are governed 
                by University guidelines and applicable UGC / statutory norms as notified in the admission prospectus.
              </p>
            </div>
          </div>

          {/* Section 3: Campus Code of Conduct & Anti-Ragging */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#C5A059]" />
              <span>3. Code of Conduct & Strict Anti-Ragging Mandate</span>
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-[#64748B] leading-relaxed">
              <p>
                <strong>Zero-Tolerance to Ragging:</strong> Ragging in any form—physical, verbal, psychological, or electronic—is 
                strictly prohibited on campus, in hostels, or in any institutional transport. Offenders face immediate suspension, 
                expulsion, and criminal referral under the Tamil Nadu Prohibition of Ragging Act and Supreme Court directives.
              </p>
              <p>
                <strong>Attendance Requirement:</strong> In strict adherence to Bar Council of India legal education norms, 
                students must maintain a minimum of 75% attendance in classroom lectures, moot courts, and practical clinical 
                assignments to be eligible to appear for University semester examinations.
              </p>
              <p>
                <strong>Professional Decorum:</strong> Students must adhere to the prescribed institutional legal dress code 
                (advocate uniform during moot courts and official functions) and uphold the highest standards of professional ethics.
              </p>
            </div>
          </div>

          {/* Section 4: Website Usage & Intellectual Property */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#C5A059]" />
              <span>4. Website Use & Intellectual Property</span>
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-[#64748B] leading-relaxed">
              <p>
                <strong>Copyright:</strong> All content, logos, course syllabi, photography, articles, and moot court materials 
                published on this portal are the intellectual property of Annai College of Law. Unauthorized reproduction, scraping, 
                or republication is strictly prohibited.
              </p>
              <p>
                <strong>Information Accuracy:</strong> While every effort is made to ensure that academic calendars, examination 
                schedules, and admission notifications are current, visitors are advised to cross-verify latest dates with official 
                notices issued on campus or via the university portal.
              </p>
            </div>
          </div>

          {/* Section 5: Jurisdiction & Contact */}
          <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1B315B] uppercase tracking-wider">
              <Mail className="w-4 h-4 text-[#C5A059]" /> Legal Inquiries & Jurisdiction
            </div>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              Any dispute or claim arising out of website usage, admission matters, or institutional governance shall be subject 
              to the exclusive jurisdiction of the competent civil courts at Kumbakonam / High Court of Judicature at Madras.
            </p>
            <div className="pt-2 text-xs font-semibold text-[#1B315B]">
              Office of Legal Affairs & Administration: <a href="mailto:admission@annaicollege.com" className="text-[#C5A059] hover:underline">admission@annaicollege.com</a>
            </div>
          </div>

          {/* Related Links */}
          <div className="bg-white p-8 rounded-2xl border border-[#E5E0D8] space-y-4 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#1B315B]">
              Related Institutional Policies
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/privacy-policy"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Privacy Policy</span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#C5A059]" />
              </Link>
              <Link
                href="/admissions/fees"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">Fee Structure & Regulatory Guidelines</span>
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
