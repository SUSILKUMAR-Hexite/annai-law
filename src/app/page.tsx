"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";

// Import Initial Data Files as Fallback Defaults
import defaultSite from "../data/site.json";
import defaultProgrammes from "../data/programmes.json";
import defaultBlogs from "../data/blogs.json";
import defaultNews from "../data/news.json";
import defaultEvents from "../data/events.json";
import defaultGallery from "../data/gallery.json";
import defaultFaqs from "../data/faqs.json";

import {
  Scale,
  GraduationCap,
  BookOpen,
  Award,
  ShieldCheck,
  Building,
  Users,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Calendar,
  Sparkles,
  Phone,
  MessageSquare,
  FileText,
  Clock,
  Compass,
  MapPin,
} from "lucide-react";

export default function Home() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeCampusFilter, setActiveCampusFilter] = useState("All");

  // Dynamic Live State loaded from Server APIs
  const [siteData, setSiteData] = useState(defaultSite);
  const [programmesData, setProgrammesData] = useState(defaultProgrammes);
  const [blogsData, setBlogsData] = useState(defaultBlogs);
  const [newsData, setNewsData] = useState(defaultNews);
  const [eventsData, setEventsData] = useState(defaultEvents);
  const [galleryData, setGalleryData] = useState(defaultGallery);
  const [faqsData, setFaqsData] = useState(defaultFaqs);

  // Fetch dynamic content from server API
  const fetchAllCmsData = async () => {
    try {
      const res = await fetch(`/api/cms?section=all&t=${Date.now()}`, { cache: "no-store" });
      const result = await res.json();
      if (result.success && result.data) {
        if (result.data.site) setSiteData(result.data.site);
        if (result.data.programmes) setProgrammesData(result.data.programmes);
        if (result.data.blogs) setBlogsData(result.data.blogs);
        if (result.data.news) setNewsData(result.data.news);
        if (result.data.events) setEventsData(result.data.events);
        if (result.data.gallery) setGalleryData(result.data.gallery);
        if (result.data.faqs) setFaqsData(result.data.faqs);
      }
    } catch (err) {
      console.log("Using default JSON fallback content");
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

      {/* Hero Section */}
      <section className="relative bg-[#0B132B] text-white py-24 lg:py-32 overflow-hidden border-b border-amber-600/20">
        <div className="absolute inset-0 z-0 opacity-35">
          <Image
            src="/images/students_campus.png"
            alt="Law college campus building with students in formal attire at golden hour"
            fill
            className="object-cover object-top"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/85 to-[#0B132B]/60 z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest block">
              {siteData.hero.tagline}
            </span>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-serif leading-tight tracking-tight text-white">
              {siteData.hero.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl font-light">
              {siteData.hero.subhead}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="/courses"
                className="gold-btn px-8 py-3.5 rounded-sm font-bold text-xs uppercase tracking-wider shadow-lg"
              >
                {siteData.hero.exploreCoursesCta}
              </Link>
              <button
                onClick={() => setIsApplyModalOpen(true)}
                className="px-8 py-3.5 rounded-sm font-bold text-xs uppercase tracking-wider border border-white text-white hover:bg-white hover:text-[#0B132B] transition"
              >
                {siteData.hero.applyNowCta}
              </button>
            </div>

            {/* Bottom Hero Feature Bar */}
            <div className="pt-12 border-t border-slate-700/60 grid grid-cols-2 md:grid-cols-6 gap-4 text-[11px] sm:text-xs text-slate-200 font-bold uppercase tracking-wider">
              {siteData.hero.highlights.map((item, idx) => (
                <div key={idx}>{item}</div>
              ))}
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
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-serif text-[#0B132B]">Academic Excellence</h3>
                <p className="text-xs text-[#64748B] mt-1">Structured legal curriculum</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#E5E0D8] shadow-sm flex items-start gap-4 hover:border-[#C5A059] transition">
              <div className="w-12 h-12 rounded-lg bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center shrink-0">
                <Building className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-serif text-[#0B132B]">Campus</h3>
                <p className="text-xs text-[#64748B] mt-1">Library, moot court & classrooms</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#E5E0D8] shadow-sm flex items-start gap-4 hover:border-[#C5A059] transition">
              <div className="w-12 h-12 rounded-lg bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-serif text-[#0B132B]">Student Development</h3>
                <p className="text-xs text-[#64748B] mt-1">Legal aid, clubs & seminars</p>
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
            {siteData.whyChoose.cards.map((card, idx) => (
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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

      {/* 5-Step Admissions Stepper */}
      <section className="py-20 bg-[#0B132B] text-white border-t border-b border-amber-600/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
              Admissions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">
              How to apply for law admission
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Five clear steps to secure your seat at Annai College of Law.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { step: "01", title: "Explore Courses", desc: "Choose 5-Year Integrated or 3-Year LL.B." },
              { step: "02", title: "Check Eligibility", desc: "Verify Class 12 / Graduate degree marks" },
              { step: "03", title: "Prepare Documents", desc: "Gather mark sheets, TC & certificates" },
              { step: "04", title: "Apply", desc: "Submit application online or on campus" },
              { step: "05", title: "Counselling", desc: "Seat allocation & document verification" },
            ].map((st) => (
              <div
                key={st.step}
                className="bg-slate-900/60 p-6 rounded-xl border border-slate-800 space-y-3 text-center hover:border-[#C5A059] transition"
              >
                <div className="w-10 h-10 rounded-full bg-[#C5A059] text-[#0B132B] font-bold text-sm mx-auto flex items-center justify-center">
                  {st.step}
                </div>
                <h4 className="font-bold text-sm font-serif text-white">{st.title}</h4>
                <p className="text-xs text-slate-400">{st.desc}</p>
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
                  className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                    activeCampusFilter === cat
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

      {/* Knowledge Center & Guidance */}
      <section className="py-20 bg-[#FAF8F5] border-t border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex justify-between items-end border-b border-[#E5E0D8] pb-4">
            <div>
              <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
                Knowledge Center
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0B132B]">
                Aspirant legal articles & guidance
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-xs font-bold text-[#C5A059] uppercase tracking-wider hover:underline"
            >
              All Knowledge Articles ➔
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogsData.map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-xl overflow-hidden border border-[#E5E0D8] shadow-sm flex flex-col justify-between group hover:border-[#C5A059] transition"
              >
                <div className="space-y-4 p-6">
                  <div className="relative h-48 w-full rounded-lg overflow-hidden border border-[#E5E0D8]">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      className="object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-[#64748B]">
                    <span className="px-2 py-0.5 bg-[#FAF8F5] border border-[#E5E0D8] text-[#C5A059] font-bold uppercase rounded">
                      {blog.category}
                    </span>
                    <span>•</span>
                    <span>{blog.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold font-serif text-[#0B132B] group-hover:text-[#C5A059] transition">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">{blog.excerpt}</p>
                </div>

                <div className="p-6 pt-0 border-t border-[#E5E0D8]/60 mt-4 flex items-center justify-between text-xs pt-4">
                  <span className="text-[#64748B] font-medium">By {blog.author}</span>
                  <Link
                    href="/blog"
                    className="text-[#C5A059] font-bold hover:underline flex items-center gap-1"
                  >
                    Read Article ➔
                  </Link>
                </div>
              </div>
            ))}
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
            <div className="flex items-center gap-2 text-xs font-bold text-[#C5A059] uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-[#C5A059]" /> Quick Answer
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
      <Footer />

      {/* Modals */}
      <ApplyModal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} />
      <SearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
    </div>
  );
}
