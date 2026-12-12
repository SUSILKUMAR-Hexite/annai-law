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
  Scale,
  FileText,
  Users,
  ShieldCheck,
  Radio,
  Gavel,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Phone,
  AlertCircle
} from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

export default function LegalAidPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullStudentLife = useCmsData<any>("student_life");
  const data = fullStudentLife?.legalAid || {};
  const legalAidCoordinator = {
    name: "Mrs. P. Backiyalakshmi",
    qualification: "B.Sc., B.L., LL.M.",
    phone: "+919360392760",
    phoneDisplay: "+91 93603 92760",
    ...(data.coordinator || {}),
  };

  // Fallback defaults if CMS data is hydrating
  const title = data.title || "Free Legal Aid Clinic & Community Justice Centre";
  const subtitle =
    data.subtitle ||
    "Providing essential clinical counseling, legal drafting assistance, and grassroots rights awareness to marginalized and rural communities across Kumbakonam and the Thanjavur delta.";
  const overviewHeading =
    data.overviewHeading || "Clinical Community Justice & Student Advocacy";
  const overview =
    data.overview ||
    "Established under Bar Council of India (BCI) clinical directives and Section 12 of the Legal Services Authorities Act, 1987, the Annai Free Legal Aid Clinic bridges courtroom education with grassroots public service. Law students work under the direct supervision of experienced advocate mentors and law faculty to handle genuine community grievances, provide actionable legal guidance, and facilitate access to statutory legal aid machinery.";

  const services =
    data.services && Array.isArray(data.services) && data.services.length > 0
      ? data.services
      : [
          {
            title: "Free Legal Consultation & Advisory",
            desc: "Pro-bono consultation hours staffed by advocate mentors and senior faculty, guiding citizens on property matters, tenancy rights, family reconciliation, and consumer remedies.",
            badge: "Direct Counseling",
          },
          {
            title: "Legal Drafting & Petition Guidance",
            desc: "Assistance for underprivileged citizens in drafting formal representations, Right to Information (RTI) petitions, revenue grievances, and statutory affidavits.",
            badge: "Drafting Support",
          },
          {
            title: "Grassroots Legal Literacy Drives",
            desc: "Student outreach camps in surrounding villages, panchayat unions, and schools, educating the public on constitutional rights, domestic violence protection, and senior citizen welfare.",
            badge: "Village Outreach",
          },
          {
            title: "Lok Adalat & Mediation Facilitation",
            desc: "Assisting citizens in resolving pre-litigation disputes amicably through alternative dispute resolution (ADR) and Lok Adalats organized in coordination with Taluk Legal Services Committees.",
            badge: "ADR & Mediation",
          },
        ];

  const outreachCampaigns =
    data.outreachCampaigns &&
    Array.isArray(data.outreachCampaigns) &&
    data.outreachCampaigns.length > 0
      ? data.outreachCampaigns
      : [
          {
            topic: "Know Your Constitutional Rights & Legal Remedies",
            channel: "Community Awareness & Media Broadcasts",
            desc: "Interactive public awareness programs and radio broadcasts explaining everyday legal protections, police complaint procedures, and free statutory legal services for rural citizens.",
          },
          {
            topic: "Farmers' Welfare, Land Rights & Tenancy Protections",
            channel: "Delta Village Panchayat Camps",
            desc: "Specialized legal camps across rural Thanjavur blocks addressing agricultural land patta documentation, crop relief procedures, and agricultural debt settlement protections.",
          },
          {
            topic: "Women's Legal Empowerment & Domestic Violence Remedies",
            channel: "Self-Help Group (SHG) Workshops",
            desc: "Sensitization drives on the Domestic Violence Act, maintenance rights under Section 125 CrPC, and dowry prohibition laws in coordination with local women's welfare groups.",
          },
          {
            topic: "Mediation Day & Court Lok Adalat Volunteer Drive",
            channel: "Kumbakonam Combined Court Complex",
            desc: "Student volunteers actively participate during National Lok Adalat sessions and Mediation Awareness Days, assisting litigants and facilitating pre-counseling.",
          },
        ];

  const clinicSchedule = data.clinicSchedule || {
    timings: "Every Wednesday & Saturday: 10:00 AM – 1:00 PM",
    location: "Legal Aid Clinic Wing, Annai College of Law Campus, Kovilacheri, Kumbakonam",
    eligibility: "Free consultation open to economically weaker citizens, agricultural workers, women, senior citizens, and marginalized individuals.",
    helpline: "Available during campus office hours for appointment booking and camp schedules.",
  };

  const getServiceIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Scale className="w-6 h-6" />;
      case 1:
        return <FileText className="w-6 h-6" />;
      case 2:
        return <Users className="w-6 h-6" />;
      case 3:
        return <ShieldCheck className="w-6 h-6" />;
      default:
        return <Scale className="w-6 h-6" />;
    }
  };

  const getCampaignIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Radio className="w-5 h-5" />;
      case 1:
        return <MapPin className="w-5 h-5" />;
      case 2:
        return <Users className="w-5 h-5" />;
      case 3:
        return <Gavel className="w-5 h-5" />;
      default:
        return <CheckCircle2 className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Clinical Legal Education & Pro-Bono Services"
        title={title}
        subtitle={subtitle}
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] flex-grow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* Institutional Mission & Clinical Overview */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm hover:border-[#C5A059] transition-all">
            <div className="flex items-start gap-4 border-b border-[#E5E0D8] pb-5">
              <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] flex items-center justify-center text-[#C5A059] shrink-0 shadow-sm">
                <Scale className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest bg-[#FAF8F5] px-2.5 py-0.5 rounded border border-[#E5E0D8] inline-block">
                  Statutory Clinical Legal Aid Cell
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                  {overviewHeading}
                </h2>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {overview}
            </p>

            {/* Quick Mandate Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              {[
                "Section 12, Legal Services Authorities Act",
                "BCI Clinical Training Standard",
                "100% Free Pro-Bono Assistance",
                "Advocate & Faculty Supervised",
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#FAF8F5] px-3.5 py-2.5 rounded-lg border border-[#E5E0D8] flex items-center gap-2 text-xs font-bold text-[#1B315B]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Core Clinical Services */}
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
                Clinical Pillars
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                Free Legal Services & Community Support
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B]">
                Hands-on clinical assistance delivered directly to rural citizens, workers, and families.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((svc: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-white p-7 rounded-2xl border border-[#E5E0D8] shadow-sm space-y-4 hover:border-[#C5A059] hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] text-[#C5A059] flex items-center justify-center shrink-0">
                        {getServiceIcon(idx)}
                      </div>
                      <span className="px-3 py-1 bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] text-[10px] font-bold uppercase tracking-wider rounded-full">
                        {svc.badge}
                      </span>
                    </div>

                    <h4 className="text-xl font-bold font-serif text-[#1B315B]">
                      {svc.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Community Care & Outreach Drives (Topic Spotlights) */}
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
                Community Care
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">
                Legal Literacy Drives & Campaign Spotlights
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B]">
                Active field outreach, village camps, radio rights broadcasting, and Lok Adalat court participation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {outreachCampaigns.map((camp: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-white p-7 rounded-2xl border border-[#E5E0D8] shadow-sm space-y-3 hover:border-[#C5A059] hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#C5A059]">
                    {getCampaignIcon(idx)}
                    <span className="uppercase tracking-wider text-[11px] bg-[#FAF8F5] px-2.5 py-0.5 rounded border border-[#E5E0D8]">
                      {camp.channel}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold font-serif text-[#1B315B] leading-snug">
                    {camp.topic}
                  </h4>

                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                    {camp.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Clinic Operations & Walk-In Information Card */}
          <div className="bg-[#1B315B] text-white p-8 sm:p-10 rounded-2xl border border-amber-600/30 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
                  Walk-In Help Desk
                </span>
                <h3 className="text-2xl font-bold font-serif text-white">
                  Clinic Consultation Hours & Location
                </h3>
              </div>
              <Link
                href="/contact"
                className="gold-btn px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow shrink-0 self-start sm:self-center inline-flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" /> Contact Legal Aid Desk
              </Link>
            </div>

            {/* Legal Aid Cell Coordinator */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#C5A059]/10 border border-[#C5A059]/40 p-5 rounded-xl">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-[#C5A059]/20 flex items-center justify-center shrink-0">
                  <Scale className="w-5 h-5 text-[#C5A059]" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest">
                    Legal Aid Cell · Coordinator
                  </p>
                  <p className="text-base sm:text-lg font-bold font-serif text-white">
                    {legalAidCoordinator.name}
                  </p>
                  <p className="text-xs text-slate-300">{legalAidCoordinator.qualification}</p>
                </div>
              </div>
              <a
                href={`tel:${legalAidCoordinator.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 self-start sm:self-center px-5 py-2.5 rounded-lg bg-white/10 border border-white/20 hover:bg-white/20 transition text-sm font-bold text-white"
              >
                <Phone className="w-4 h-4 text-[#C5A059]" /> {legalAidCoordinator.phoneDisplay}
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm">
              <div className="space-y-2 bg-[#122342] p-5 rounded-xl border border-white/10">
                <div className="flex items-center gap-2 text-[#C5A059] font-bold">
                  <Clock className="w-4 h-4" /> Consultation Hours
                </div>
                <p className="text-slate-200 leading-relaxed font-medium">
                  {clinicSchedule.timings}
                </p>
              </div>

              <div className="space-y-2 bg-[#122342] p-5 rounded-xl border border-white/10">
                <div className="flex items-center gap-2 text-[#C5A059] font-bold">
                  <MapPin className="w-4 h-4" /> Clinic Location
                </div>
                <p className="text-slate-200 leading-relaxed font-medium">
                  {clinicSchedule.location}
                </p>
              </div>

              <div className="space-y-2 bg-[#122342] p-5 rounded-xl border border-white/10">
                <div className="flex items-center gap-2 text-[#C5A059] font-bold">
                  <Users className="w-4 h-4" /> Beneficiary Eligibility
                </div>
                <p className="text-slate-200 leading-relaxed font-medium">
                  {clinicSchedule.eligibility}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs text-slate-300">
              <p className="italic">
                {data.disclaimer ||
                  "The Free Legal Aid Clinic operates strictly as a pro-bono educational and clinical training initiative in accordance with BCI norms."}
              </p>
              <a
                href="https://share.google/r6ki3KQQWa1tiEVIq"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C5A059] hover:underline font-bold inline-flex items-center gap-1.5 shrink-0"
              >
                View Campus on Google Maps <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Related Student Life & Training Portals */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
              Explore Related Practical Training & Co-Curriculars
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/campus/moot-court"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">
                  Moot Court Hall & Advocacy
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/student-life/clubs"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">
                  Clubs & Committees
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/student-life/seminars"
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
              >
                <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">
                  Seminars & Workshops
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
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
