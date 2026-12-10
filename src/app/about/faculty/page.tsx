"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { ChevronRight, GraduationCap, UserRound } from "lucide-react";
import { useCmsData } from "@/hooks/useCmsData";
import { DEFAULT_CMS_DATA } from "@/data/defaultCmsData";

type Person = { name: string; designation?: string; qualification?: string; image?: string };

function PersonCard({ person }: { person: Person }) {
  const [imgFailed, setImgFailed] = useState(false);
  return (
    <div className="bg-white rounded-xl border border-[#E5E0D8] shadow-sm overflow-hidden hover:border-[#C5A059] hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col">
      <div className="aspect-[4/5] bg-[#FAF8F5] overflow-hidden">
        {person.image && !imgFailed ? (
          <img
            src={person.image}
            alt={person.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#C5A059]/50">
            <UserRound className="w-16 h-16" />
          </div>
        )}
      </div>
      <div className="p-4 text-center space-y-1 border-t-2 border-[#C5A059] flex-1">
        <h3 className="font-bold font-serif text-[#1B315B] leading-snug">{person.name}</h3>
        {person.designation && (
          <p className="text-[11px] font-bold text-[#C5A059] uppercase tracking-wide">{person.designation}</p>
        )}
        {person.qualification && <p className="text-xs text-[#64748B] leading-relaxed">{person.qualification}</p>}
      </div>
    </div>
  );
}

export default function FacultyPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const fullAbout = useCmsData<any>("about");

  // Falls back to the built-in default if the saved CMS data predates this section.
  const data = { ...DEFAULT_CMS_DATA.about.faculty, ...(fullAbout?.faculty || {}) };
  const profile: string[] = (Array.isArray(data.principalProfile) ? data.principalProfile : []).filter(
    (p: unknown) => typeof p === "string" && p.trim()
  );
  const members: Person[] = (Array.isArray(data.members) ? data.members : []).filter((m: any) => m?.name);
  const staff: Person[] = (Array.isArray(data.staff) ? data.staff : []).filter((m: any) => m?.name);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category={data.badge || "Academic Staff"}
        title={data.title || "Faculty Profiles"}
        subtitle={data.subtitle}
      />

      <section className="py-14 sm:py-20 bg-[#F8F6F0] grow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Principal's profile */}
          {data.principalName && (
            <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] shadow-sm">
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden shadow-md bg-[#FAF8F5] shrink-0">
                  <img
                    src={data.principalImage || "/images/principal_dr_p_sangili_kannan.jpg"}
                    alt={data.principalName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-4 flex-1 text-center md:text-left">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest">
                      Profile of the Principal
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B]">{data.principalName}</h2>
                    {data.principalRole && (
                      <p className="text-sm font-bold text-[#C5A059] uppercase tracking-wider">{data.principalRole}</p>
                    )}
                    {data.principalQualifications && (
                      <p className="text-xs sm:text-sm italic text-[#64748B] flex items-start gap-1.5 justify-center md:justify-start">
                        <GraduationCap className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                        {data.principalQualifications}
                      </p>
                    )}
                  </div>
                  <div className="space-y-3 text-sm text-[#475569] leading-relaxed text-left">
                    {profile.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  <Link
                    href="/about/principal-message"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1B315B] hover:text-[#C5A059]"
                  >
                    Read the Principal&apos;s message <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Faculty members */}
          {members.length > 0 && (
            <div className="space-y-6">
              <div className="border-b border-[#E5E0D8] pb-3">
                <h2 className="text-2xl font-bold font-serif text-[#1B315B]">{data.membersHeading || "Faculty Members"}</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                {members.map((m, i) => (
                  <PersonCard key={`${m.name}-${i}`} person={m} />
                ))}
              </div>
            </div>
          )}

          {/* Librarian & Physical Education */}
          {staff.length > 0 && (
            <div className="space-y-6">
              <div className="border-b border-[#E5E0D8] pb-3">
                <h2 className="text-2xl font-bold font-serif text-[#1B315B]">
                  {data.staffHeading || "Librarian & Physical Education"}
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                {staff.map((m, i) => (
                  <PersonCard key={`${m.name}-${i}`} person={m} />
                ))}
              </div>
            </div>
          )}

          {/* Related Pages Navigation */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-sm">
            <h3 className="text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-3">
              Related pages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { href: "/about/principal-message", label: "Principal's Message" },
                { href: "/about/chairman-message", label: "Chairman's Message" },
                { href: "/about/management", label: "Management" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] hover:text-[#C5A059] transition flex items-center justify-between group"
                >
                  <span className="font-bold text-xs text-[#1B315B] group-hover:text-[#C5A059]">{l.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              ))}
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
