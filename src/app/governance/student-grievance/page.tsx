"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import GovernanceSidebar from "@/components/GovernanceSidebar";
import { CheckCircle2, Info, Loader2, Send, ShieldCheck, Users } from "lucide-react";
import { COMMITTEES, GRIEVANCE_CATEGORIES, GRIEVANCE_LIMITS as L } from "@/lib/grievanceCategories";

const GRIEVANCE_CELL = [
  { name: "Mrs. P. Backiyalakshmi", designation: "Assistant Professor in Law" },
  { name: "Ms. Aiswarya Santosh", designation: "Assistant Professor in Law" },
];

type Values = {
  category: string;
  subject: string;
  description: string;
  anonymous: boolean;
  name: string;
  registerNo: string;
  email: string;
  phone: string;
  website: string;
};
const EMPTY: Values = { category: "", subject: "", description: "", anonymous: false, name: "", registerNo: "", email: "", phone: "", website: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const field =
  "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#1B315B] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/40 focus:border-[#C5A059]";

export default function StudentGrievancePage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending">("idle");
  const [done, setDone] = useState<{ reference: string; devNotice?: string } | null>(null);
  const [failure, setFailure] = useState("");

  const cat = GRIEVANCE_CATEGORIES.find((c) => c.id === v.category);
  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV((s) => ({ ...s, [k]: val }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };
  const border = (k: string) => (errors[k] ? "border-red-400" : "border-[#E5E0D8]");

  const validate = () => {
    const e: Record<string, string> = {};
    if (!v.category) e.category = "Please choose a category";
    if (!v.subject.trim()) e.subject = "Please enter a subject";
    if (v.description.trim().length < 20) e.description = "Please describe the grievance (at least 20 characters)";
    if (!v.anonymous && v.email.trim() && !EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address";
    if (!v.anonymous && v.phone.trim() && v.phone.replace(/\D/g, "").length < 10) e.phone = "Please enter a valid phone number";
    return e;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setFailure("");
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setState("sending");
    try {
      const res = await fetch("/api/grievance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(v),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data?.errors) setErrors(data.errors);
        throw new Error(data?.message || "");
      }
      setDone({ reference: data.reference, devNotice: data.devNotice });
      setV(EMPTY);
    } catch (err) {
      setFailure((err as Error).message || "We couldn't submit your grievance. Please try again.");
    } finally {
      setState("idle");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header onOpenApplyModal={() => setIsApplyModalOpen(true)} onOpenSearchModal={() => setIsSearchModalOpen(true)} />

      <SubpageHeaderBanner
        category="Governance"
        title="Student Grievance"
        subtitle="Raise a grievance with the committee that handles it. Your submission goes straight to the committee by email."
      />

      <section className="py-12 sm:py-16 bg-[#F8F6F0] grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-[270px_minmax(0,1fr)]">
          <GovernanceSidebar />

          <div className="min-w-0 space-y-6">
          <div className="bg-[#1B315B] rounded-2xl border border-[#C5A059]/40 shadow-sm p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C5A059]/20 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-[#C5A059]" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">Contact in person</p>
                <h2 className="text-xl sm:text-2xl font-bold font-serif text-white">Student Grievance Cell</h2>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {GRIEVANCE_CELL.map((m) => (
                <div key={m.name} className="bg-[#122342] border border-white/10 rounded-xl p-4">
                  <p className="font-bold text-white">{m.name}</p>
                  <p className="text-xs text-slate-300">{m.designation}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-300">
              Students may also meet the members of the Student Grievance Cell in person with any grievance.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E0D8] shadow-sm p-6 sm:p-8 space-y-6">
            <div className="border-b border-[#E5E0D8] pb-3">
              <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#1B315B]">Submit a grievance</h2>
            </div>

            {done ? (
              <div role="status" className="text-center py-10 space-y-4">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                <h3 className="text-xl font-bold font-serif">Your grievance has been submitted</h3>
                <p className="text-sm text-[#475569] max-w-lg mx-auto">
                  It has been sent to the committee concerned. Please note your reference number and quote it in any follow-up with the
                  college.
                </p>
                <p className="inline-block font-mono font-bold text-lg bg-[#FAF8F5] border border-[#C5A059] rounded-lg px-4 py-2">{done.reference}</p>
                {done.devNotice && <p className="text-xs text-orange-600">{done.devNotice}</p>}
                <div>
                  <button type="button" onClick={() => setDone(null)} className="text-sm font-semibold text-[#9A7A3A] underline">
                    Submit another grievance
                  </button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={submit} className="space-y-5">
                <div className="flex gap-3 bg-[#EEF3FB] border-l-4 border-[#1B315B] rounded-r-lg p-4 text-sm text-[#334155] leading-relaxed">
                  <Info className="w-5 h-5 text-[#1B315B] shrink-0 mt-0.5" />
                  <p>
                    Your grievance is seen only by the committee and officers handling it. You may submit anonymously; add contact details
                    if you would like a reply. For ragging or harassment emergencies, also inform the Principal immediately.
                  </p>
                </div>

                {/* Honeypot */}
                <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                  <label>
                    Website
                    <input tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => set("website", e.target.value)} />
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="g-category" className="block text-sm font-semibold mb-1.5">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="g-category"
                      value={v.category}
                      onChange={(e) => set("category", e.target.value)}
                      aria-invalid={!!errors.category}
                      className={`${field} ${border("category")}`}
                    >
                      <option value="">Choose a category</option>
                      {GRIEVANCE_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    {errors.category ? (
                      <p className="text-xs text-red-600 mt-1">{errors.category}</p>
                    ) : (
                      cat && (
                        <p className="text-xs text-[#64748B] mt-1 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" /> Goes to: {COMMITTEES[cat.committee]}
                        </p>
                      )
                    )}
                  </div>
                  <div>
                    <label htmlFor="g-subject" className="block text-sm font-semibold mb-1.5">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="g-subject"
                      maxLength={L.subject}
                      value={v.subject}
                      onChange={(e) => set("subject", e.target.value)}
                      aria-invalid={!!errors.subject}
                      className={`${field} ${border("subject")}`}
                    />
                    {errors.subject && <p className="text-xs text-red-600 mt-1">{errors.subject}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="g-desc" className="flex justify-between text-sm font-semibold mb-1.5">
                    <span>
                      Describe the grievance <span className="text-red-500">*</span>
                    </span>
                    <span className="text-xs font-normal text-[#94A3B8]">
                      {v.description.length} / {L.description}
                    </span>
                  </label>
                  <textarea
                    id="g-desc"
                    rows={7}
                    maxLength={L.description}
                    value={v.description}
                    onChange={(e) => set("description", e.target.value)}
                    aria-invalid={!!errors.description}
                    placeholder="What happened, when and where, and what you would like done about it."
                    className={`${field} ${border("description")} resize-y`}
                  />
                  {errors.description && <p className="text-xs text-red-600 mt-1">{errors.description}</p>}
                </div>

                <label className="flex items-center gap-2.5 text-sm font-semibold cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={v.anonymous}
                    onChange={(e) => set("anonymous", e.target.checked)}
                    className="w-4 h-4 accent-[#1B315B]"
                  />
                  Submit anonymously
                </label>

                {!v.anonymous && (
                  <div className="space-y-3">
                    <p className="text-xs text-[#64748B]">Optional: add your details if you would like a reply.</p>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="g-name" className="block text-sm font-semibold mb-1.5">
                          Name
                        </label>
                        <input id="g-name" autoComplete="name" maxLength={L.name} value={v.name} onChange={(e) => set("name", e.target.value)} className={`${field} border-[#E5E0D8]`} />
                      </div>
                      <div>
                        <label htmlFor="g-reg" className="block text-sm font-semibold mb-1.5">
                          Register No. / Year &amp; Course
                        </label>
                        <input id="g-reg" maxLength={L.registerNo} value={v.registerNo} onChange={(e) => set("registerNo", e.target.value)} className={`${field} border-[#E5E0D8]`} />
                      </div>
                      <div>
                        <label htmlFor="g-email" className="block text-sm font-semibold mb-1.5">
                          Email
                        </label>
                        <input
                          id="g-email"
                          type="email"
                          autoComplete="email"
                          maxLength={L.email}
                          value={v.email}
                          onChange={(e) => set("email", e.target.value)}
                          aria-invalid={!!errors.email}
                          className={`${field} ${border("email")}`}
                        />
                        {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="g-phone" className="block text-sm font-semibold mb-1.5">
                          Phone
                        </label>
                        <input
                          id="g-phone"
                          type="tel"
                          autoComplete="tel"
                          maxLength={L.phone}
                          value={v.phone}
                          onChange={(e) => set("phone", e.target.value)}
                          aria-invalid={!!errors.phone}
                          className={`${field} ${border("phone")}`}
                        />
                        {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                      </div>
                    </div>
                  </div>
                )}

                {failure && (
                  <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                    {failure}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={state === "sending"}
                    className="inline-flex items-center gap-2 bg-[#1B315B] hover:bg-[#122342] disabled:opacity-60 text-white font-bold rounded-lg px-6 py-3 text-sm transition"
                  >
                    {state === "sending" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    {state === "sending" ? "Submitting…" : "Submit grievance"}
                  </button>
                  <Link href="/governance/committees#sgrc" className="text-xs font-semibold text-[#9A7A3A] hover:underline">
                    See committee members
                  </Link>
                </div>
              </form>
            )}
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
