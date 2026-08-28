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
} from "lucide-react";
import { DEFAULT_CMS_DATA } from "@/data/defaultCmsData";

export default function Home() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeCampusFilter, setActiveCampusFilter] = useState("All");

  // Dynamic Live State loaded from Server APIs
  const [siteData, setSiteData] = useState<any>({
    hero: {
      tagline: "Building the Next Generation of Legal Professional",
      title: "Build your future in law",
      subhead: "Begin your journey towards a rewarding legal career with Annai College of Law.",
      exploreCoursesCta: "Explore Courses",
      applyNowCta: "Apply Now",
      highlights: [
        "5-Year B.A. LL.B. (Hons.)",
        "3-Year LL.B. (Hons.)",
        "Moot Court Advocacy",
        "Legal aid cell"
      ]
    },
    about: {
      sectionTag: "About the college",
      headline: "Shape your future in legal education",
      paragraph1: "Annai College of Law is an educational organisation (law college) located in Tamil Nadu, India. It provides legal education programmes, moot court training, legal research exposure and legal aid activities for law students.",
      paragraph2: "Teaching combines classroom instruction with moot court practice, drafting exercises, internships and legal aid work, so students graduate able to read a statute, argue a position and serve a client responsibly.",
      ctaText: "Discover Annai College of Law"
    },
    whyChoose: {
      sectionTag: "Why choose Annai",
      headline: "An institution built around legal practice",
      cards: [
        {
          title: "Clinical Legal Exposure",
          description: "Hands-on court practice, drafting workshops, and litigation exposure supervised by experienced advocates."
        },
        {
          title: "Experienced Faculty",
          description: "Teaching and clinical supervision by the college's faculty of law."
        },
        {
          title: "Moot Court Training",
          description: "Memorial drafting and oral advocacy practice before faculty benches."
        },
        {
          title: "Legal Research",
          description: "Library-based research method, citation practice and seminar papers."
        },
        {
          title: "Student Development",
          description: "Legal aid camps, clubs, committees and seminars beyond the classroom."
        },
        {
          title: "Campus Experience",
          description: "Law library, moot court hall, lecture classrooms and student amenities."
        }
      ]
    }
  });
  const [programmesData, setProgrammesData] = useState<any[]>(DEFAULT_CMS_DATA.programmes || []);
  const [newsData, setNewsData] = useState<any[]>(DEFAULT_CMS_DATA.news || []);
  const [eventsData, setEventsData] = useState<any[]>(DEFAULT_CMS_DATA.events || []);
  const [galleryData, setGalleryData] = useState<any[]>(
    DEFAULT_CMS_DATA.gallery || [
      {
        title: "Law College Campus Grounds",
        desc: "Lush green palms and South Indian academic block at Annai College of Law",
        category: "Campus",
        image: "/images/students_campus.png"
      },
      {
        title: "Moot Court Hall Advocacy",
        desc: "Tamil law students practicing advocacy in formal advocate gowns",
        category: "Moot Court",
        image: "/images/moot_court.png"
      },
      {
        title: "Comprehensive Law Library",
        desc: "Extensive collection of Indian Law Reports and law journals",
        category: "Library",
        image: "/images/library.png"
      },
      {
        title: "Interactive Lecture Hall",
        desc: "Modern law lecture hall with South Indian law faculty and students",
        category: "Classrooms",
        image: "/images/lecture_hall.png"
      },
      {
        title: "Aerial View of Campus",
        desc: "Serene campus in Tamil Nadu with green palm groves and sports grounds",
        category: "Campus",
        image: "/images/campus_aerial.png"
      },
      {
        title: "Academic Block Entrance",
        desc: "Traditional South Indian architecture with red-tiled roofs and stone archways",
        category: "Campus",
        image: "/images/academic_block.png"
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
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans pb-16">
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
            <span className="text-[11px] sm:text-xs font-bold text-[#C5A059] uppercase tracking-widest block drop-shadow">
              {siteData.hero.tagline}
            </span>

            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-serif leading-tight tracking-tight text-white drop-shadow-md">
              {siteData.hero.title}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-100 leading-relaxed max-w-2xl font-light drop-shadow">
              {siteData.hero.subhead}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2 sm:pt-4">
              <Link
                href="/courses"
                className="gold-btn px-6 sm:px-8 py-3 sm:py-3.5 rounded-sm font-bold text-[11px] sm:text-xs uppercase tracking-wider shadow-lg text-center"
              >
                {siteData.hero.exploreCoursesCta}
              </Link>
              <button
                type="button"
                onClick={() => setIsApplyModalOpen(true)}
                className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-sm font-bold text-[11px] sm:text-xs uppercase tracking-wider border border-white text-white hover:bg-white hover:text-[#0B132B] transition text-center"
              >
                {siteData.hero.applyNowCta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Key Pillars / Highlights Bar */}
      <section className="bg-[#FAF8F5] py-12 border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-[#E5E0D8] shadow-sm flex items-start gap-4 hover:border-[#C5A059] transition">
              <div className="w-12 h-12 rounded-lg bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center shrink-0">
                <Scale className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-serif text-[#0B132B]">Clinical Legal Exposure</h3>
                <p className="text-xs text-[#64748B] mt-1">Court drafting & advocacy workshops</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#E5E0D8] shadow-sm flex items-start gap-4 hover:border-[#C5A059] transition">
              <div className="w-12 h-12 rounded-lg bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center shrink-0">
                <Building className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-serif text-[#0B132B]">Campus Infrastructure</h3>
                <p className="text-xs text-[#64748B] mt-1">Law library, moot court & classrooms</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#E5E0D8] shadow-sm flex items-start gap-4 hover:border-[#C5A059] transition">
              <div className="w-12 h-12 rounded-lg bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-serif text-[#0B132B]">Student Legal Aid</h3>
                <p className="text-xs text-[#64748B] mt-1">Legal aid cell, clubs & seminars</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-[#F8F6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[380px] sm:h-[450px] rounded-2xl overflow-hidden shadow-lg border border-[#E5E0D8]">
              <Image
                src="/images/campus_aerial.png"
                alt="Aerial view of the college campus with lawns and academic buildings"
                fill
                className="object-cover"
                unoptimized
              />
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
                  {siteData.about.sectionTag}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0B132B]">
                  {siteData.about.headline}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                {siteData.about.paragraph1}
              </p>

              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                {siteData.about.paragraph2}
              </p>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="gold-btn px-8 py-3.5 rounded-sm font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2"
                >
                  {siteData.about.ctaText} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Annai (6 Practice-Focused Pillars) */}
      <section className="py-20 bg-[#FAF8F5] border-t border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
              {siteData.whyChoose.sectionTag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0B132B]">
              {siteData.whyChoose.headline}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteData.whyChoose.cards.map((card: any, idx: number) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-xl border border-[#E5E0D8] shadow-sm space-y-4 hover:border-[#C5A059] hover:shadow-md transition"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center font-serif font-bold text-sm">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-bold font-serif text-[#0B132B]">{card.title}</h3>
                <p className="text-xs text-[#64748B] leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programmes Directory */}
      <section className="py-20 bg-[#F8F6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
              Academic Programmes
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0B132B]">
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
              } gap-8`}
          >
            {programmesData.map((prog) => (
              <div
                key={prog.id}
                className="bg-white p-8 rounded-xl border border-[#E5E0D8] shadow-sm space-y-6 flex flex-col justify-between hover:border-[#C5A059] transition"
              >
                <div className="space-y-4">
                  <span className="px-3 py-1 bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] text-[10px] font-bold uppercase tracking-wider rounded-full inline-block">
                    {prog.category}
                  </span>
                  <h3 className="text-2xl font-bold font-serif text-[#0B132B]">{prog.title}</h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">{prog.description}</p>
                  <div className="pt-2 border-t border-[#E5E0D8] space-y-2 text-xs text-[#0B132B]">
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
                    className="gold-btn w-full py-3 rounded-sm font-bold text-xs uppercase tracking-wider block text-center shadow-sm"
                  >
                    Programme Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Admission Process Stepper */}
      <section className="py-20 bg-[#0B132B] text-white border-t border-b border-amber-600/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
              Admissions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">
              Admission Process
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Four clear steps to secure your seat at Annai College of Law.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Online Application",
                desc: "Submit your application through the official application portal.",
              },
              {
                step: "02",
                title: "Application Scrutiny",
                desc: "Your application will be reviewed by the Selection Committee based on the prescribed admission criteria.",
              },
              {
                step: "03",
                title: "Personal Interview",
                desc: "Shortlisted applicants will be invited for an in-person interaction along with their parent/guardian.",
              },
              {
                step: "04",
                title: "Final Selection",
                desc: "The final selection list for Management Quota seats will be communicated by the College after completion of the selection process.",
              },
            ].map((st) => (
              <div
                key={st.step}
                className="bg-slate-900/60 p-6 rounded-xl border border-slate-800 space-y-3 text-center hover:border-[#C5A059] transition flex flex-col items-center justify-start"
              >
                <div className="w-10 h-10 rounded-full bg-[#C5A059] text-[#0B132B] font-bold text-sm flex items-center justify-center shrink-0 shadow-md">
                  {st.step}
                </div>
                <h4 className="font-bold text-base font-serif text-white">{st.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <button
              onClick={() => setIsApplyModalOpen(true)}
              className="gold-btn px-8 py-3.5 rounded-sm font-bold text-xs uppercase tracking-wider shadow-lg"
            >
              Start Your Application Online
            </button>
          </div>
        </div>
      </section>

      {/* Dynamic Campus Gallery */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
              Campus
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0B132B]">
              Campus experience
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B]">
              Library, moot court hall, classrooms and student activity.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2">
            {["All", "Campus", "Library", "Moot Court", "Classrooms", "Events", "Student Activities"].map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCampusFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition ${activeCampusFilter === cat
                    ? "bg-[#0B132B] text-white shadow"
                    : "bg-white text-[#64748B] border border-[#E5E0D8] hover:text-[#0B132B]"
                    }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl overflow-hidden border border-[#E5E0D8] shadow-sm group hover:border-[#C5A059] transition flex flex-col justify-between"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.desc}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    unoptimized
                  />
                  <span className="absolute top-3 left-3 bg-[#0B132B]/80 text-[#C5A059] px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>
                <div className="p-5 space-y-1">
                  <h4 className="font-bold text-base font-serif text-[#0B132B]">{item.title}</h4>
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
              <div className="flex justify-between items-end border-b border-[#E5E0D8] pb-4">
                <div>
                  <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
                    Updates
                  </span>
                  <h3 className="text-2xl font-bold font-serif text-[#0B132B]">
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

              <div className="space-y-4">
                {newsData.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white p-6 rounded-xl border border-[#E5E0D8] shadow-sm space-y-2 hover:border-[#C5A059] transition"
                  >
                    <div className="flex items-center gap-3 text-[11px] text-[#64748B]">
                      <span className="px-2 py-0.5 bg-[#FAF8F5] border border-[#E5E0D8] rounded text-[#C5A059] font-bold uppercase">
                        {item.type}
                      </span>
                      <span>{item.date}</span>
                    </div>
                    <h4 className="text-lg font-bold font-serif text-[#0B132B]">{item.title}</h4>
                    <p className="text-xs text-[#64748B] leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="space-y-6">
              <div className="border-b border-[#E5E0D8] pb-4">
                <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
                  Calendar
                </span>
                <h3 className="text-2xl font-bold font-serif text-[#0B132B]">Upcoming Events</h3>
              </div>

              <div className="space-y-4">
                {eventsData.map((ev) => (
                  <div
                    key={ev.id}
                    className="bg-white p-5 rounded-xl border border-[#E5E0D8] shadow-sm flex items-start gap-4 hover:border-[#C5A059] transition"
                  >
                    <div className="w-12 h-14 rounded-lg bg-[#0B132B] text-white flex flex-col items-center justify-center shrink-0 border border-[#C5A059]/40">
                      <span className="text-xs font-bold text-[#C5A059]">{ev.month}</span>
                      <span className="text-lg font-bold font-serif leading-none">{ev.day}</span>
                    </div>
                    <div className="space-y-1 text-xs">
                      <span className="text-[10px] font-bold text-[#C5A059] uppercase">{ev.category}</span>
                      <h4 className="font-bold text-[#0B132B] leading-snug">{ev.title}</h4>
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
          <div className="text-center space-y-3">
            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0B132B]">
              Questions about law admissions
            </h2>
          </div>

          {/* Featured Quick Answer Box */}
          <div className="bg-[#0B132B] text-white p-6 sm:p-8 rounded-2xl shadow-xl border border-amber-600/30 space-y-3">
            <div className="text-xs font-bold text-[#C5A059] uppercase tracking-wider">
              Quick Answer
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
              {faqsData.quickAnswer}
            </p>
          </div>

          {/* Accordion FAQ List */}
          <div className="space-y-4">
            {faqsData.items?.map((faq: any, idx: number) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.id || idx}
                  className="bg-white rounded-xl border border-[#E5E0D8] shadow-sm overflow-hidden transition"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left font-serif font-bold text-sm sm:text-base text-[#0B132B] flex justify-between items-center gap-4 hover:text-[#C5A059] transition"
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
