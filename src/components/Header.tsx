"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown,
  Handshake,
  Send,
} from "lucide-react";
import { AFFILIATION_DOC, BCI_DOC } from "@/components/AffiliationDocLink";

const ACCREDITATIONS = [
  { href: BCI_DOC, logo: "/images/logos/bci.png", alt: "Bar Council of India logo", short: "BCI", kicker: "Recognized by", name: "Bar Council of India", note: "BCI: D 864:2026" },
  { href: AFFILIATION_DOC, logo: "/images/logos/tndalu.png", alt: "Tamil Nadu Dr. Ambedkar Law University logo", short: "TNDALU", kicker: "Affiliated to", name: "TNDALU", note: "Dr. Ambedkar Law University, Chennai" },
];

interface HeaderProps {
  onOpenApplyModal?: () => void;
  onOpenEnquiryModal?: () => void;
  onOpenSearchModal?: () => void;
}

export default function Header({ onOpenApplyModal, onOpenEnquiryModal, onOpenSearchModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const closeAll = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#E5E0D8] shadow-xs">
      <div className="w-full mx-auto px-3 sm:px-5 lg:px-6">
        <div className="flex items-center justify-between h-20 gap-2 2xl:gap-4">

          {/* LEFT: Institution Brand Logo */}
          <Link href="/" onClick={closeAll} className="flex items-center gap-3 shrink-0 py-1 group">
            <img
              src="/images/logo.png"
              alt="Annai College of Law Logo"
              className="h-12 sm:h-14 w-auto object-contain transition-transform group-hover:scale-[1.02]"
            />
          </Link>

          {/* MIDDLE: Horizontal Nav Links (Desktop) */}
          <nav className="hidden xl:flex items-center gap-1 2xl:gap-2 text-[11px] xl:text-xs 2xl:text-[13px] font-bold text-[#1B315B] ml-2 2xl:ml-4 shrink-0">
            <Link
              href="/"
              className="px-1.5 xl:px-2 2xl:px-3 py-1.5 rounded-md hover:text-[#C5A059] transition whitespace-nowrap nav-link-animated"
            >
              Home
            </Link>

            {/* 1. About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("about")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-1.5 xl:px-2 2xl:px-3 py-1.5 rounded-md hover:text-[#C5A059] transition whitespace-nowrap nav-link-animated">
                About <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>
              {activeDropdown === "about" && (
                <div className="absolute top-full left-0 w-60 bg-white border border-[#E5E0D8] rounded-xl shadow-xl py-2 nav-dropdown-animate">
                  <Link
                    href="/about/college-profile"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    College Profile
                  </Link>
                  <Link
                    href="/about/vision-mission"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Vision & Mission
                  </Link>
                  <Link
                    href="/about/management"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Management
                  </Link>
                  <Link
                    href="/about/chairman-message"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Chairman&apos;s Message
                  </Link>
                  <Link
                    href="/about/principal-message"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Principal&apos;s Message
                  </Link>
                  <Link
                    href="/about/faculty"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Faculty Profiles
                  </Link>
                  <Link
                    href="/about/recognition-affiliation"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Recognition & Affiliation
                  </Link>
                  <Link
                    href="/governance/committees"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Statutory Committees
                  </Link>
                  <Link
                    href="/public-information/rti"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    RTI & Public Information
                  </Link>
                </div>
              )}
            </div>

            {/* 2. Academics Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("academics")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-1.5 xl:px-2 2xl:px-3 py-1.5 rounded-md hover:text-[#C5A059] transition whitespace-nowrap nav-link-animated">
                Academics <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>
              {activeDropdown === "academics" && (
                <div className="absolute top-full left-0 w-52 bg-white border border-[#E5E0D8] rounded-xl shadow-xl py-2 nav-dropdown-animate">
                  <Link
                    href="/courses"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Courses
                  </Link>
                  <Link
                    href="/academics/research"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Research
                  </Link>
                  <Link
                    href="/academics/academic-calendar"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Academic Calendar
                  </Link>
                  <Link
                    href="/academics/examinations"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Examinations & Results
                  </Link>
                </div>
              )}
            </div>

            {/* 3. Admissions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("admissions")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-1.5 xl:px-2 2xl:px-3 py-1.5 rounded-md hover:text-[#C5A059] transition whitespace-nowrap nav-link-animated">
                Admissions <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>
              {activeDropdown === "admissions" && (
                <div className="absolute top-full left-0 w-56 bg-white border border-[#E5E0D8] rounded-xl shadow-xl py-2 nav-dropdown-animate">
                  <Link
                    href="/admissions/eligibility"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Eligibility
                  </Link>
                  <Link
                    href="/admissions/process"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Admission Process
                  </Link>
                  <Link
                    href="/admissions/fees"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Fees
                  </Link>
                  <Link
                    href="/admissions/documents"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Documents
                  </Link>
                  <Link
                    href="/admissions/scholarships"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Scholarships
                  </Link>
                </div>
              )}
            </div>

            {/* 4. Campus Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("campus")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-1.5 xl:px-2 2xl:px-3 py-1.5 rounded-md hover:text-[#C5A059] transition whitespace-nowrap nav-link-animated">
                Campus <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>
              {activeDropdown === "campus" && (
                <div className="absolute top-full left-0 w-48 bg-white border border-[#E5E0D8] rounded-xl shadow-xl py-2 nav-dropdown-animate">
                  <Link
                    href="/campus/library"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Library
                  </Link>
                  <Link
                    href="/campus/moot-court"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Moot Court
                  </Link>
                  <Link
                    href="/campus/classrooms"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Classrooms
                  </Link>
                  <Link
                    href="/campus/hostel"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Hostel
                  </Link>
                  <Link
                    href="/campus/sports"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Sports
                  </Link>
                </div>
              )}
            </div>

            {/* 5. Student Life Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("studentLife")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-1.5 xl:px-2 2xl:px-3 py-1.5 rounded-md hover:text-[#C5A059] transition whitespace-nowrap nav-link-animated">
                Student Life <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>
              {activeDropdown === "studentLife" && (
                <div className="absolute top-full left-0 w-52 bg-white border border-[#E5E0D8] rounded-xl shadow-xl py-2 nav-dropdown-animate">
                  <Link
                    href="/student-life/clubs"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Clubs & Committees
                  </Link>
                  <Link
                    href="/student-life/seminars"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Seminars
                  </Link>
                </div>
              )}
            </div>

            {/* 6. News & Events Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("news")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-1.5 xl:px-2 2xl:px-3 py-1.5 rounded-md hover:text-[#C5A059] transition whitespace-nowrap nav-link-animated">
                News & Events <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>
              {activeDropdown === "news" && (
                <div className="absolute top-full left-0 w-44 bg-white border border-[#E5E0D8] rounded-xl shadow-xl py-2 nav-dropdown-animate">
                  <Link
                    href="/news"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    News
                  </Link>
                  <Link
                    href="/events"
                    onClick={closeAll}
                    className="block px-4 py-2 hover:bg-[#FAF8F5] hover:text-[#C5A059] transition text-xs font-semibold"
                  >
                    Events
                  </Link>
                </div>
              )}
            </div>

            {/* Blog Direct Link */}
            <Link
              href="/blogs"
              className="px-1.5 xl:px-2 2xl:px-3 py-1.5 rounded-md hover:text-[#C5A059] transition whitespace-nowrap nav-link-animated"
            >
              Blog
            </Link>

            {/* Contact Direct Link */}
            <Link
              href="/contact"
              className="px-1.5 xl:px-2 2xl:px-3 py-1.5 rounded-md hover:text-[#C5A059] transition whitespace-nowrap nav-link-animated"
            >
              Contact
            </Link>
          </nav>

          {/* RIGHT: Action Buttons & Mobile Menu Toggle */}
          <div className="flex items-center gap-1.5 xl:gap-2 2xl:gap-3 ml-auto shrink-0 justify-end">
            {/* Recognition & Affiliation logos (BCI, TNDALU) — each opens its certificate */}
            <div className="hidden md:max-xl:flex min-[1400px]:flex items-center gap-3 min-[1900px]:gap-4 border-r border-[#E5E0D8] pr-3 min-[1900px]:pr-4 mr-1 shrink-0">
              {ACCREDITATIONS.map((a, i) => (
                <React.Fragment key={a.name}>
                  {i > 0 && <span aria-hidden="true" className="h-9 w-px bg-[#E5E0D8]" />}
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${a.kicker} ${a.name} — view certificate`}
                    className="flex flex-col items-center gap-0.5 group"
                  >
                    <img src={a.logo} alt={a.alt} className="h-9 w-auto object-contain transition-transform group-hover:scale-105" />
                    <span className="text-[9px] font-bold uppercase tracking-wider leading-none text-[#1B315B] group-hover:text-[#C5A059]">
                      {a.short}
                    </span>
                  </a>
                </React.Fragment>
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-1.5 xl:gap-2 2xl:gap-2.5 shrink-0">
              {/* Legal Aid Cell Button */}
              <Link
                href="/legal-aid"
                className="bg-[#C5A059] hover:bg-[#b38f4d] text-white text-[10px] xl:text-[11px] 2xl:text-xs font-bold uppercase tracking-wider px-3.5 xl:px-4 h-9 xl:h-10 rounded inline-flex items-center justify-center gap-1.5 shadow-xs transition whitespace-nowrap"
              >
                <Handshake className="w-3.5 h-3.5 shrink-0" />
                <span>LEGAL AID CELL</span>
              </Link>

              {/* Apply Now Button */}
              <button
                type="button"
                onClick={onOpenApplyModal}
                className="npfWidgetButton npfWidget-d42233417c945f8b51ec2c32bdf74b76 bg-[#C5A059] hover:bg-[#b38f4d] text-white text-[10px] xl:text-[11px] 2xl:text-xs font-bold uppercase tracking-wider px-3.5 xl:px-4 h-9 xl:h-10 rounded inline-flex items-center justify-center gap-1.5 shadow-xs transition whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5 shrink-0" />
                <span>APPLY NOW</span>
              </button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex xl:hidden items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-[#1B315B] text-white"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 text-[#C5A059]" />}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b-4 border-[#C5A059] px-6 py-6 space-y-6 font-sans text-xs max-h-[80vh] overflow-y-auto">
          {/* About Section */}
          <div className="space-y-1.5 border-b pb-3">
            <p className="font-bold text-[#C5A059] uppercase tracking-wider text-[11px]">About</p>
            <div className="flex flex-col space-y-1 pl-2">
              <Link href="/about/college-profile" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">College Profile</Link>
              <Link href="/about/vision-mission" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Vision & Mission</Link>
              <Link href="/about/management" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Management</Link>
              <Link href="/about/chairman-message" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Chairman&apos;s Message</Link>
              <Link href="/about/principal-message" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Principal&apos;s Message</Link>
              <Link href="/about/faculty" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Faculty Profiles</Link>
              <Link href="/about/recognition-affiliation" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Recognition & Affiliation</Link>
              <Link href="/governance/committees" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Statutory Committees</Link>
              <Link href="/public-information/rti" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">RTI & Public Information</Link>
            </div>
          </div>

          {/* Academics Section */}
          <div className="space-y-1.5 border-b pb-3">
            <p className="font-bold text-[#C5A059] uppercase tracking-wider text-[11px]">Academics</p>
            <div className="flex flex-col space-y-1 pl-2">
              <Link href="/courses" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Courses</Link>
              <Link href="/academics/research" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Research</Link>
              <Link href="/academics/academic-calendar" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Academic Calendar</Link>
              <Link href="/academics/examinations" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Examinations & Results</Link>
            </div>
          </div>

          {/* Admissions Section */}
          <div className="space-y-1.5 border-b pb-3">
            <p className="font-bold text-[#C5A059] uppercase tracking-wider text-[11px]">Admissions</p>
            <div className="flex flex-col space-y-1 pl-2">
              <Link href="/admissions/eligibility" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Eligibility</Link>
              <Link href="/admissions/process" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Admission Process</Link>
              <Link href="/admissions/fees" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Fees</Link>
              <Link href="/admissions/documents" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Documents</Link>
              <Link href="/admissions/scholarships" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Scholarships</Link>
            </div>
          </div>

          {/* Campus Section */}
          <div className="space-y-1.5 border-b pb-3">
            <p className="font-bold text-[#C5A059] uppercase tracking-wider text-[11px]">Campus</p>
            <div className="flex flex-col space-y-1 pl-2">
              <Link href="/campus/library" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Library</Link>
              <Link href="/campus/moot-court" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Moot Court</Link>
              <Link href="/campus/classrooms" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Classrooms</Link>
              <Link href="/campus/hostel" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Hostel</Link>
              <Link href="/campus/sports" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Sports</Link>
            </div>
          </div>

          {/* Student Life Section */}
          <div className="space-y-1.5 border-b pb-3">
            <p className="font-bold text-[#C5A059] uppercase tracking-wider text-[11px]">Student Life</p>
            <div className="flex flex-col space-y-1 pl-2">
              <Link href="/student-life/clubs" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Clubs & Committees</Link>
              <Link href="/student-life/seminars" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Seminars</Link>
            </div>
          </div>

          {/* News & Events Section */}
          <div className="space-y-1.5 border-b pb-3">
            <p className="font-bold text-[#C5A059] uppercase tracking-wider text-[11px]">News & Events</p>
            <div className="flex flex-col space-y-1 pl-2">
              <Link href="/news" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">News</Link>
              <Link href="/events" onClick={closeAll} className="py-1 text-[#1B315B] hover:text-[#C5A059]">Events</Link>
            </div>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <Link
              href="/legal-aid"
              onClick={closeAll}
              className="bg-[#C5A059] text-white text-center py-2.5 rounded font-bold uppercase tracking-wider"
            >
              🤝 LEGAL AID CELL
            </Link>
            <button
              onClick={() => { closeAll(); onOpenApplyModal?.(); }}
              className="bg-[#1B315B] text-white py-2.5 rounded font-bold uppercase tracking-wider"
            >
              APPLY NOW
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
