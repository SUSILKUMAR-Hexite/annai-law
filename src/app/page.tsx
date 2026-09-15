"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import {
  GraduationCap,
  Building,
  Users,
  Scale,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Landmark,
  BookOpen,
  Feather,
  Target,
  Eye,
  CheckCircle2,
  Award,
} from "lucide-react";
import { DEFAULT_CMS_DATA } from "@/data/defaultCmsData";

export default function Home() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeCampusFilter, setActiveCampusFilter] = useState("All");

  // Dynamic Live State loaded from Server APIs (initialized with DEFAULT_CMS_DATA.site for zero-flicker render)
  const [siteData, setSiteData] = useState<any>(DEFAULT_CMS_DATA.site);
  const [programmesData, setProgrammesData] = useState<any[]>(DEFAULT_CMS_DATA.programmes || []);
  const [newsData, setNewsData] = useState<any[]>(DEFAULT_CMS_DATA.news || []);
  const [eventsData, setEventsData] = useState<any[]>(DEFAULT_CMS_DATA.events || []);
  const [galleryData, setGalleryData] = useState<any[]>(
    DEFAULT_CMS_DATA.gallery || [
      {
        title: "Practical Advocacy & Legal Clinic",
        desc: "Students engaging in case analysis, practical advocacy workshops, and peer legal discussions.",
        category: "Campus",
        image: "/images/campus_advocates_lawn.jpg"
      },
      {
        title: "Moot Court Training & Advocacy",
        desc: "Rigorous simulated appellate proceedings developing courtroom presentation and oral argumentation skills.",
        category: "Moot Court",
        image: "/images/moot_court.png"
      },
      {
        title: "Law Library & Legal Research Wing",
        desc: "Comprehensive legal repository housing landmark law reports, statutory codes, and national journals.",
        category: "Library",
        image: "/images/library.png"
      },
      {
        title: "Academic Lecture Sessions",
        desc: "Interactive discourse on constitutional jurisprudence, procedural codes, and legal theory led by faculty.",
        category: "Classrooms",
        image: "/images/lecture_hall.png"
      },
      {
        title: "Case Briefing & Legal Analysis",
        desc: "Collaborative peer research groups reviewing trial records, statutory interpretations, and memorial drafts.",
        category: "Campus",
        image: "/images/campus_case_briefing_hd.jpg"
      },
      {
        title: "Student Life & Academic Exchange",
        desc: "A collegial campus environment fostering debate, legal scholarship, and professional leadership development.",
        category: "Campus",
        image: "/images/campus_academic_exchange_hd.jpg"
      }
    ]
  );
  const [faqsData, setFaqsData] = useState<any>(
    DEFAULT_CMS_DATA.faqs || { quickAnswer: "", items: [] }
  );

  // Fetch dynamic content from server API
  const fetchAllCmsData = async () => {
    try {
      const res = await fetch(`/api/cms?section=all&t=${Date.now()}`, { cache: "no-store" });
      const result = await res.json();
      if (result.success && result.data) {
        if (result.data.site) setSiteData(result.data.site);
        if (result.data.programmes) setProgrammesData(result.data.programmes);
        if (result.data.news) setNewsData(result.data.news);
        if (result.data.events) setEventsData(result.data.events);
        if (result.data.gallery) setGalleryData(result.data.gallery);
        if (result.data.faqs) setFaqsData(result.data.faqs);
      }
    } catch (err) {
      console.log("Using default fallback content");
    }
  };

  useEffect(() => {
    fetchAllCmsData();
  }, []);

  const filteredGallery =
    activeCampusFilter === "All"
      ? galleryData
      : galleryData.filter((item) => item.category === activeCampusFilter);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      {/* Header Navigation */}
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      {/* Hero Section - Fully Responsive across Mobile, Laptops & Desktops */}
      <section className="relative bg-[#0B132B] text-white pt-16 pb-20 sm:pt-20 sm:pb-24 md:pt-24 md:pb-28 lg:pt-28 lg:pb-32 min-h-[80vh] sm:min-h-[520px] md:min-h-[580px] lg:min-h-[640px] xl:min-h-[700px] flex items-center overflow-hidden border-b border-amber-600/20 w-full">
        {/* Responsive Background Video Container */}
        <div className="absolute inset-0 z-0 opacity-80 overflow-hidden pointer-events-none w-full h-full">
          {/* Mobile-Optimized Video (visible only on mobile screens < 640px) */}
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="block sm:hidden absolute inset-0 w-full h-full min-w-full min-h-full object-cover object-center transform-gpu scale-100 pointer-events-none select-none"
          >
            <source src="/videos/law%20mob.mp4" type="video/mp4" />
            <source src="/videos/law mob.mp4" type="video/mp4" />
          </video>

          {/* Desktop / Laptop / PC Video (visible only on screens >= 640px) */}
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="hidden sm:block absolute inset-0 w-full h-full min-w-full min-h-full object-cover object-center transform-gpu scale-105 pointer-events-none select-none"
          >
            <source src="/videos/law%20final.mp4" type="video/mp4" />
            <source src="/videos/law final.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Dynamic Dark Gradient Overlay for Maximum Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/60 to-[#0B132B]/40 z-0 pointer-events-none" />

        {/* Hero Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="max-w-4xl space-y-4 sm:space-y-6">
            <span className="text-[11px] sm:text-xs font-bold text-[#C5A059] uppercase tracking-widest block drop-shadow reveal-fade-up">
              {siteData.hero.tagline}
            </span>

            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-serif leading-tight tracking-tight text-white drop-shadow-md reveal-fade-up delay-100">
              {siteData.hero.title}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-100 leading-relaxed max-w-2xl font-light drop-shadow reveal-fade-up delay-200">
              {siteData.hero.subhead}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2 sm:pt-4 reveal-fade-up delay-300">
              <Link
                href="/courses"
                className="gold-btn px-6 sm:px-8 py-3 sm:py-3.5 rounded-sm font-bold text-[11px] sm:text-xs uppercase tracking-wider shadow-lg text-center hover:scale-105 transition-transform"
              >
                {siteData.hero.exploreCoursesCta}
              </Link>
              <button
                type="button"
                onClick={() => setIsApplyModalOpen(true)}
                className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-sm font-bold text-[11px] sm:text-xs uppercase tracking-wider border border-white text-white hover:bg-white hover:text-[#1B315B] transition-all hover:scale-105 text-center"
              >
                {siteData.hero.applyNowCta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Approvals & Affiliations Showcase */}
      <section className="bg-[#FAF8F5] py-14 sm:py-16 border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center gap-3">
              <div className="h-[1px] w-12 sm:w-24 bg-[#C5A059]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#C5A059]" />
              <h2 className="text-sm sm:text-base font-bold uppercase tracking-widest text-[#1B315B]">
                APPROVALS &amp; AFFILIATIONS
              </h2>
              <div className="w-2.5 h-2.5 rounded-full bg-[#C5A059]" />
              <div className="h-[1px] w-12 sm:w-24 bg-[#C5A059]" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 1. Affiliated to Tamil Nadu Dr. Ambedkar Law University */}
            <div className="bg-white p-8 sm:p-10 rounded-2xl sm:rounded-3xl border border-[#E5E0D8] shadow-sm hover:border-[#C5A059] hover:shadow-md transition-all duration-300 flex flex-col items-center text-center justify-between space-y-6 group">
              <div className="space-y-4 flex flex-col items-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FAF8F5] text-[#1B315B] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition-all duration-300 shadow-sm">
                  <Landmark className="w-8 h-8 sm:w-10 sm:h-10" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold font-serif text-[#1B315B] leading-snug">
                  Affiliated to Tamil Nadu Dr. Ambedkar Law University
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Tamil Nadu&apos;s apex specialized state university governing comprehensive legal education, standardized syllabus, and official degree conferment.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E0D8] w-full flex justify-center">
                <span className="text-xs font-bold text-[#1B315B] bg-[#FAF8F5] px-3.5 py-1.5 rounded-lg border border-[#E5E0D8]">
                  State Government University
                </span>
              </div>
            </div>

            {/* 2. Approved by Bar Council of India */}
            <div className="bg-white p-8 sm:p-10 rounded-2xl sm:rounded-3xl border border-[#E5E0D8] shadow-sm hover:border-[#C5A059] hover:shadow-md transition-all duration-300 flex flex-col items-center text-center justify-between space-y-6 group">
              <div className="space-y-4 flex flex-col items-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FAF8F5] text-[#1B315B] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition-all duration-300 shadow-sm">
                  <Scale className="w-8 h-8 sm:w-10 sm:h-10" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold font-serif text-[#1B315B] leading-snug">
                  Approved by Bar Council of India
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Apex statutory regulatory council in New Delhi, entitling our graduates to enroll as Advocates across all State Bar Councils throughout India.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E0D8] w-full flex justify-center">
                <span className="text-xs font-bold text-[#1B315B] bg-[#FAF8F5] px-3.5 py-1.5 rounded-lg border border-[#E5E0D8]">
                  Statutory Professional Body
                </span>
              </div>
            </div>

            {/* 3. Recognized under 2(f) & 12(B) of UGC Act */}
            <div className="bg-white p-8 sm:p-10 rounded-2xl sm:rounded-3xl border border-[#E5E0D8] shadow-sm hover:border-[#C5A059] hover:shadow-md transition-all duration-300 flex flex-col items-center text-center justify-between space-y-6 group">
              <div className="space-y-4 flex flex-col items-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FAF8F5] text-[#1B315B] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition-all duration-300 shadow-sm">
                  <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold font-serif text-[#1B315B] leading-snug">
                  Recognized under 2(f) &amp; 12(B) of UGC Act
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Central statutory accreditation by the University Grants Commission, New Delhi, validating institutional equivalence and central scholarship eligibility.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E0D8] w-full flex justify-center">
                <span className="text-xs font-bold text-[#1B315B] bg-[#FAF8F5] px-3.5 py-1.5 rounded-lg border border-[#E5E0D8]">
                  Central Higher Education Status
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Classic Shape Your Future Layout */}
      <section className="py-20 bg-[#F8F6F0] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[380px] sm:h-[480px] rounded-2xl overflow-hidden shadow-lg border border-[#E5E0D8] group reveal-fade-right">
              <Image
                src="/images/law_classroom_students.jpg"
                alt="Tamil law students in an interactive classroom lecture at Annai College of Law"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                unoptimized
              />
            </div>

            <div className="space-y-6">
              <div className="space-y-2 reveal-fade-left">
                <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
                  {siteData.about.sectionTag || "About the college"}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#1B315B]">
                  {siteData.about.headline || "Shape your future in legal education"}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed reveal-fade-left delay-100">
                {siteData.about.paragraph1}
              </p>

              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed reveal-fade-left delay-200">
                {siteData.about.paragraph2}
              </p>

              {/* 4 Focus Pillars from brochure */}
              <div className="grid grid-cols-2 gap-3 pt-2 reveal-fade-left delay-250">
                <div className="bg-white p-3 rounded-xl border border-[#E5E0D8] flex items-center gap-2.5">
                  <BookOpen className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span className="text-xs font-bold text-[#1B315B]">Academic Excellence</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-[#E5E0D8] flex items-center gap-2.5">
                  <Scale className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span className="text-xs font-bold text-[#1B315B]">Practical Training</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-[#E5E0D8] flex items-center gap-2.5">
                  <Feather className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span className="text-xs font-bold text-[#1B315B]">Legal Research</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-[#E5E0D8] flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span className="text-xs font-bold text-[#1B315B]">Social Justice & Ethics</span>
                </div>
              </div>

              <div className="pt-2 reveal-fade-left delay-300">
                <Link
                  href="/about"
                  className="gold-btn px-8 py-3.5 rounded-sm font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 hover:translate-x-1 transition-transform"
                >
                  {siteData.about.ctaText || "Discover Annai College of Law"} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Annai (6 Practice-Focused Pillars) */}
      <section className="py-20 bg-[#FAF8F5] border-t border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3 reveal-fade-up">
            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
              {siteData.whyChoose.sectionTag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#1B315B]">
              {siteData.whyChoose.headline}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-stagger">
            {siteData.whyChoose.cards.map((card: any, idx: number) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-xl border border-[#E5E0D8] shadow-sm space-y-4 hover:border-[#C5A059] hover:-translate-y-2 hover:shadow-lg transition-all duration-300 reveal-scale"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center font-serif font-bold text-sm">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-bold font-serif text-[#1B315B]">{card.title}</h3>
                <p className="text-xs text-[#64748B] leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programmes Directory */}
      <section className="py-20 bg-[#F8F6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3 reveal-fade-up">
            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
              Academic Programmes
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#1B315B]">
              Law degrees & qualifications
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B]">
              Full-time law degree programmes combining classroom lectures with clinical legal training.
            </p>
          </div>

          <div
            className={`grid grid-cols-1 ${programmesData.length === 1
              ? "max-w-xl mx-auto"
              : programmesData.length === 2
                ? "md:grid-cols-2 max-w-5xl mx-auto"
                : "md:grid-cols-3"
              } gap-8 reveal-stagger`}
          >
            {programmesData.map((prog) => (
              <div
                key={prog.id}
                className="bg-white p-8 rounded-xl border border-[#E5E0D8] shadow-sm space-y-6 flex flex-col justify-between hover:border-[#C5A059] hover:-translate-y-2 hover:shadow-lg transition-all duration-300 reveal-fade-up"
              >
                <div className="space-y-4">
                  <span className="px-3 py-1 bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] text-[10px] font-bold uppercase tracking-wider rounded-full inline-block">
                    {prog.category}
                  </span>
                  <h3 className="text-2xl font-bold font-serif text-[#1B315B]">{prog.title}</h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">{prog.description}</p>
                  <div className="pt-2 border-t border-[#E5E0D8] space-y-2 text-xs text-[#1B315B]">
                    <div>
                      <span className="font-bold text-[#C5A059]">Duration: </span>
                      {prog.duration}
                    </div>
                    <div>
                      <span className="font-bold text-[#C5A059]">Eligibility: </span>
                      {prog.eligibility}
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    href={prog.slug}
                    className="gold-btn w-full py-3 rounded-sm font-bold text-xs uppercase tracking-wider block text-center shadow-sm hover:scale-[1.02] transition-transform"
                  >
                    Programme Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Step Admission Process Stepper */}
      <section className="py-20 bg-[#1B315B] text-white border-t border-b border-amber-600/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3 reveal-fade-up">
            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
              Admissions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">
              Admission Process
            </h2>
            <p className="text-xs sm:text-sm text-slate-200">
              Five clear steps to secure your seat at Annai College of Law.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 reveal-stagger">
            {[
              {
                step: "Step 1",
                title: "Application Submission",
                desc: "Submit your online or offline application form along with academic credentials.",
              },
              {
                step: "Step 2",
                title: "Application short listing",
                desc: "Application scrutiny and merit-based shortlisting by the admissions committee.",
              },
              {
                step: "Step 3",
                title: "Counseling & Document Verification",
                desc: "In-person counseling session and verification of original certificates.",
              },
              {
                step: "Step 4",
                title: "Admission Confirmation",
                desc: "Provisional seat allocation and admission confirmation letter issued.",
              },
              {
                step: "Step 5",
                title: "Fees payment",
                desc: "Payment of prescribed tuition fees to finalize admission registration.",
              },
            ].map((st) => (
              <div
                key={st.step}
                className="bg-[#122342]/80 p-5 rounded-xl border border-white/10 space-y-3 text-center hover:border-[#C5A059] hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-start shadow-md reveal-fade-up"
              >
                <div className="px-3 py-1 rounded-full bg-[#C5A059] text-[#1B315B] font-bold text-xs shrink-0 shadow-md">
                  {st.step}
                </div>
                <h4 className="font-bold text-sm font-serif text-white">{st.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

          {/* Scholarship Note */}
          <div className="text-center pt-1">
            <p className="text-xs text-[#C5A059] italic tracking-wide">
              Merit-based scholarships and financial assistance are offered to deserving students.
            </p>
          </div>

          <div className="text-center pt-2 reveal-fade-up delay-200">
            <button
              onClick={() => setIsApplyModalOpen(true)}
              className="gold-btn px-8 py-3.5 rounded-sm font-bold text-xs uppercase tracking-wider shadow-lg hover:scale-105 transition-transform"
            >
              Start Your Application Online
            </button>
          </div>
        </div>
      </section>

      {/* Dynamic Campus Gallery */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3 reveal-fade-up">
            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
              Campus
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#1B315B]">
              Campus experience
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B]">
              Library, moot court hall, classrooms and student activity.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 reveal-fade-up delay-100">
            {["All", "Campus", "Library", "Moot Court", "Classrooms", "Events", "Student Activities"].map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCampusFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition ${activeCampusFilter === cat
                    ? "bg-[#1B315B] text-white shadow"
                    : "bg-white text-[#64748B] border border-[#E5E0D8] hover:text-[#1B315B]"
                    }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal-stagger">
            {filteredGallery.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl overflow-hidden border border-[#E5E0D8] shadow-sm group hover:border-[#C5A059] hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 flex flex-col justify-between reveal-scale"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.desc}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    unoptimized
                  />
                  <span className="absolute top-3 left-3 bg-[#1B315B]/80 text-[#C5A059] px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>
                <div className="p-5 space-y-1">
                  <h4 className="font-bold text-base font-serif text-[#1B315B]">{item.title}</h4>
                  <p className="text-xs text-[#64748B] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Life, News & Events */}
      <section className="py-20 bg-[#F8F6F0] border-t border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* News & Announcements */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex justify-between items-end border-b border-[#E5E0D8] pb-4 reveal-fade-up">
                <div>
                  <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
                    Updates
                  </span>
                  <h3 className="text-2xl font-bold font-serif text-[#1B315B]">
                    News & Announcements
                  </h3>
                </div>
                <Link
                  href="/news"
                  className="text-xs font-bold text-[#C5A059] uppercase tracking-wider hover:underline"
                >
                  View All News ➔
                </Link>
              </div>

              <div className="space-y-4 reveal-stagger">
                {newsData.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white p-6 rounded-xl border border-[#E5E0D8] shadow-sm space-y-2 hover:border-[#C5A059] hover:-translate-y-1 hover:shadow-md transition-all duration-300 reveal-fade-up"
                  >
                    <div className="flex items-center gap-3 text-[11px] text-[#64748B]">
                      <span className="px-2 py-0.5 bg-[#FAF8F5] border border-[#E5E0D8] rounded text-[#C5A059] font-bold uppercase">
                        {item.type}
                      </span>
                      <span>{item.date}</span>
                    </div>
                    <h4 className="text-lg font-bold font-serif text-[#1B315B]">{item.title}</h4>
                    <p className="text-xs text-[#64748B] leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="space-y-6">
              <div className="border-b border-[#E5E0D8] pb-4 reveal-fade-up">
                <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
                  Calendar
                </span>
                <h3 className="text-2xl font-bold font-serif text-[#1B315B]">Upcoming Events</h3>
              </div>

              <div className="space-y-4 reveal-stagger">
                {eventsData.map((ev) => (
                  <div
                    key={ev.id}
                    className="bg-white p-5 rounded-xl border border-[#E5E0D8] shadow-sm flex items-start gap-4 hover:border-[#C5A059] hover:-translate-y-1 hover:shadow-md transition-all duration-300 reveal-fade-up"
                  >
                    <div className="w-12 h-14 rounded-lg bg-[#1B315B] text-white flex flex-col items-center justify-center shrink-0 border border-[#C5A059]/40">
                      <span className="text-xs font-bold text-[#C5A059]">{ev.month}</span>
                      <span className="text-lg font-bold font-serif leading-none">{ev.day}</span>
                    </div>
                    <div className="space-y-1 text-xs">
                      <span className="text-[10px] font-bold text-[#C5A059] uppercase">{ev.category}</span>
                      <h4 className="font-bold text-[#1B315B] leading-snug">{ev.title}</h4>
                      <p className="text-[#64748B] text-[11px] leading-relaxed">{ev.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ & Quick Answer Box */}
      <section className="py-20 bg-[#F8F6F0] border-t border-[#E5E0D8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3 reveal-fade-up">
            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#1B315B]">
              Questions about law admissions
            </h2>
          </div>

          {/* Featured Quick Answer Box */}
          <div className="bg-[#1B315B] text-white p-6 sm:p-8 rounded-2xl shadow-xl border border-amber-600/30 space-y-3 reveal-scale hover:shadow-2xl transition-all duration-300">
            <div className="text-xs font-bold text-[#C5A059] uppercase tracking-wider">
              Quick Answer
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
              {faqsData.quickAnswer}
            </p>
          </div>

          {/* Accordion FAQ List */}
          <div className="space-y-4 reveal-stagger">
            {faqsData.items?.map((faq: any, idx: number) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.id || idx}
                  className="bg-white rounded-xl border border-[#E5E0D8] shadow-sm overflow-hidden transition-all duration-300 reveal-fade-up"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left font-serif font-bold text-sm sm:text-base text-[#1B315B] flex justify-between items-center gap-4 hover:text-[#C5A059] transition"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#C5A059] shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#C5A059] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-[#64748B] leading-relaxed border-t border-[#E5E0D8]/60 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Floating Action Buttons */}
      <FloatingActionButtons onOpenApplyModal={() => setIsApplyModalOpen(true)} />

      {/* Site Footer */}
      <Footer onOpenApplyModal={() => setIsApplyModalOpen(true)} />

      {/* Modals */}
      <ApplyModal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} />
      <SearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
    </div>
  );
}
