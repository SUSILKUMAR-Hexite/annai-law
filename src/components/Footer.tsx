"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ExternalLink, Clock } from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";

interface FooterProps {
  onOpenApplyModal?: () => void;
}

export default function Footer({ onOpenApplyModal }: FooterProps) {
  const site = useCmsData<any>("site");
  const contact = site?.contactInfo;
  const phoneRaw = contact?.phone || "9944144645, 9442628955";
  const phoneNumbers = phoneRaw.split(",").map((p: string) => p.trim());
  const email = contact?.email || "admission@annaicollege.com";

  return (
    <footer className="bg-[#1B315B] text-slate-200 text-xs border-t-4 border-[#C5A059]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {/* Top Section: Identity & Address */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10 border-b border-white/10">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block bg-white p-3 rounded-xl shadow-md border border-[#C5A059]/40 group transition-transform hover:scale-[1.02]"
            >
              <img
                src="/images/logo.png"
                alt="Annai College of Law"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-slate-300 text-xs leading-relaxed max-w-sm">
              Annai College of Law is committed to creating competent, ethical and socially responsible legal professionals. We blend academic excellence with practical training, legal research and professional ethics to shape the leaders of tomorrow.
            </p>
            <div className="pt-2 flex flex-wrap gap-2 text-[10px] text-amber-300/80 font-medium">
              <span>• Affiliated to TNDALU</span>
              <span>• Approved by BCI</span>
            </div>
          </div>

          <div className="space-y-3 text-slate-300">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#C5A059]">Campus Location</h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
              <div>
                <p className="text-white font-semibold">Annai College of Law</p>
                <p className="text-slate-200 text-xs">{contact?.address || "Kumbakonam, Thanjavur District, Tamil Nadu, India"}</p>
              </div>
            </div>
            <div className="pt-1">
              <a
                href="https://share.google/r6ki3KQQWa1tiEVIq"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C5A059] hover:underline font-bold text-xs inline-flex items-center gap-1"
              >
                View on Google Maps <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="space-y-3 text-slate-300">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#C5A059]">Contact & Hours</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <div className="flex flex-wrap gap-1.5 font-semibold">
                  {phoneNumbers.map((p: string, i: number) => (
                    <React.Fragment key={p}>
                      {i > 0 && <span className="text-slate-400">,</span>}
                      <a href={`tel:${p.replace(/[^0-9+]/g, "")}`} className="hover:text-[#C5A059] transition">
                        {p}
                      </a>
                    </React.Fragment>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-[#C5A059] transition">
                  {email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 pt-1 text-slate-300">
                <Clock className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>{contact?.hours || "Monday to Saturday, 9:30 AM – 5:00 PM IST"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section: 6 Organized Nav Columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-xs">
          {/* Column 1: About */}
          <div className="space-y-3">
            <h4 className="font-bold text-[#C5A059] uppercase tracking-wider text-xs border-b border-white/10 pb-1">About</h4>
            <ul className="space-y-2">
              <li><Link href="/about/college-profile" className="hover:text-[#C5A059] transition">College Profile</Link></li>
              <li><Link href="/about/vision-mission" className="hover:text-[#C5A059] transition">Vision & Mission</Link></li>
              <li><Link href="/about/management" className="hover:text-[#C5A059] transition">Management</Link></li>
              <li><Link href="/about/chairman-message" className="hover:text-[#C5A059] transition">Chairman&apos;s Message</Link></li>
              <li><Link href="/about/principal-message" className="hover:text-[#C5A059] transition">Principal&apos;s Message</Link></li>
              <li><Link href="/about/faculty" className="hover:text-[#C5A059] transition">Faculty Profiles</Link></li>
              <li><Link href="/about/recognition-affiliation" className="hover:text-[#C5A059] transition">Recognition & Affiliation</Link></li>
              <li><Link href="/governance/committees" className="hover:text-[#C5A059] transition">Statutory Committees</Link></li>
              <li><Link href="/governance/student-grievance" className="hover:text-[#C5A059] transition">Student Grievance</Link></li>
              <li><Link href="/public-information/rti" className="hover:text-[#C5A059] transition">RTI & Public Information</Link></li>
            </ul>
          </div>

          {/* Column 2: Academics */}
          <div className="space-y-3">
            <h4 className="font-bold text-[#C5A059] uppercase tracking-wider text-xs border-b border-white/10 pb-1">Academics</h4>
            <ul className="space-y-2">
              <li><Link href="/courses" className="hover:text-[#C5A059] transition">Courses</Link></li>
              <li><Link href="/academics/research" className="hover:text-[#C5A059] transition">Research</Link></li>
              <li><Link href="/academics/academic-calendar" className="hover:text-[#C5A059] transition">Academic Calendar</Link></li>
              <li><Link href="/academics/examinations" className="hover:text-[#C5A059] transition">Examinations & Results</Link></li>
            </ul>
          </div>

          {/* Column 3: Admissions */}
          <div className="space-y-3">
            <h4 className="font-bold text-[#C5A059] uppercase tracking-wider text-xs border-b border-white/10 pb-1">Admissions</h4>
            <ul className="space-y-2">
              <li><Link href="/admissions/eligibility" className="hover:text-[#C5A059] transition">Eligibility</Link></li>
              <li><Link href="/admissions/process" className="hover:text-[#C5A059] transition">Admission Process</Link></li>
              <li><Link href="/admissions/fees" className="hover:text-[#C5A059] transition">Fees</Link></li>
              <li><Link href="/admissions/documents" className="hover:text-[#C5A059] transition">Documents</Link></li>
              <li><Link href="/admissions/scholarships" className="hover:text-[#C5A059] transition">Scholarships</Link></li>
            </ul>
          </div>

          {/* Column 4: Campus */}
          <div className="space-y-3">
            <h4 className="font-bold text-[#C5A059] uppercase tracking-wider text-xs border-b border-white/10 pb-1">Campus</h4>
            <ul className="space-y-2">
              <li><Link href="/campus/library" className="hover:text-[#C5A059] transition">Library</Link></li>
              <li><Link href="/campus/moot-court" className="hover:text-[#C5A059] transition">Moot Court</Link></li>
              <li><Link href="/campus/classrooms" className="hover:text-[#C5A059] transition">Classrooms</Link></li>
              <li><Link href="/campus/hostel" className="hover:text-[#C5A059] transition">Hostel</Link></li>
              <li><Link href="/campus/sports" className="hover:text-[#C5A059] transition">Sports</Link></li>
            </ul>
          </div>

          {/* Column 5: Student Life */}
          <div className="space-y-3">
            <h4 className="font-bold text-[#C5A059] uppercase tracking-wider text-xs border-b border-white/10 pb-1">Student Life</h4>
            <ul className="space-y-2">
              <li><Link href="/student-life/clubs" className="hover:text-[#C5A059] transition">Clubs & Committees</Link></li>
              <li><Link href="/student-life/seminars" className="hover:text-[#C5A059] transition">Seminars</Link></li>
              <li><Link href="/legal-aid" className="hover:text-[#C5A059] transition">Legal Aid Cell</Link></li>
            </ul>
          </div>

          {/* Column 6: News & Events */}
          <div className="space-y-3">
            <h4 className="font-bold text-[#C5A059] uppercase tracking-wider text-xs border-b border-white/10 pb-1">News & Events</h4>
            <ul className="space-y-2">
              <li><Link href="/news" className="hover:text-[#C5A059] transition">News</Link></li>
              <li><Link href="/events" className="hover:text-[#C5A059] transition">Events</Link></li>
              <li><Link href="/blogs" className="hover:text-[#C5A059] transition">Knowledge Center</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 pb-6 sm:pb-2 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-400 sm:pr-28">
          <p>© {new Date().getFullYear()} Annai College of Law, Tamil Nadu, India. All Rights Reserved.</p>
          <div className="flex items-center gap-6 text-slate-300">
            <Link href="/privacy-policy" className="hover:text-[#C5A059] transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#C5A059] transition">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
