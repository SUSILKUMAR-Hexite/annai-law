"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import type { EnquiryForm as FormConfig } from "@/lib/blog/core";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Errors = Partial<Record<"name" | "email" | "phone", string>>;

export default function EnquiryForm({
  form,
  blogSlug,
  className = "",
  preview = false,
}: {
  form: FormConfig | null | undefined;
  blogSlug?: string;
  className?: string;
  preview?: boolean;
}) {
  const options = form?.interestOptions || [];
  const showInterest = !!form?.showInterest && options.length > 0;
  const [values, setValues] = useState({ name: "", email: "", phone: "", interest: "", website: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [failure, setFailure] = useState("");

  if (!form?.enabled) return null;
  const interest = values.interest || options[0] || "";

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const v = k === "phone" ? e.target.value.replace(/[^\d\s-]/g, "") : e.target.value;
    setValues((s) => ({ ...s, [k]: v }));
    if (k in errors) setErrors((s) => ({ ...s, [k]: undefined }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (!values.name.trim()) e.name = "Please enter your name";
    if (!EMAIL_RE.test(values.email.trim())) e.email = "Please enter a valid email address";
    const digits = values.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) e.phone = "Please enter a valid phone number";
    return e;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setFailure("");
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    if (preview) {
      setState("done");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/public/blogs/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone,
          courseOfInterest: showInterest ? interest : undefined,
          blogSlug,
          website: values.website,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "");
      setState("done");
    } catch (err) {
      setState("idle");
      setFailure((err as Error).message || "We couldn't send your enquiry. Please try again.");
    }
  };

  const field = "w-full rounded-lg border px-3 py-2.5 text-sm text-[#1B315B] bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059]/40";
  const border = (k: keyof Errors) => (errors[k] ? "border-red-400" : "border-[#E5E0D8] focus:border-[#C5A059]");

  return (
    <div className={`bg-white rounded-2xl border border-[#E5E0D8] shadow-sm overflow-hidden ${className}`}>
      <div className="bg-[#1B315B] text-white px-5 py-4 border-b-2 border-[#C5A059]">
        <h2 className="text-lg font-bold">{form.title}</h2>
        {form.subtitle && <p className="text-xs text-slate-300 mt-1 leading-relaxed">{form.subtitle}</p>}
      </div>

      {state === "done" ? (
        <div role="status" className="px-5 py-8 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <p className="font-bold text-[#1B315B]">{form.successTitle}</p>
          <p className="text-sm text-[#64748B]">{form.successMessage}</p>
          {preview && (
            <button
              type="button"
              onClick={() => {
                setState("idle");
                setValues({ name: "", email: "", phone: "", interest: "", website: "" });
              }}
              className="text-xs font-semibold text-[#9A7A3A] underline"
            >
              Show the form again
            </button>
          )}
        </div>
      ) : (
        <form noValidate onSubmit={submit} className="px-5 py-5 space-y-3">
          {/* Honeypot: hidden from people, bots tend to fill it. */}
          <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
            <label>
              Website
              <input type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1" htmlFor="enq-name">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              id="enq-name"
              autoComplete="name"
              value={values.name}
              onChange={set("name")}
              aria-invalid={!!errors.name}
              className={`${field} ${border("name")}`}
            />
            {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1" htmlFor="enq-email">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="enq-email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={set("email")}
              aria-invalid={!!errors.email}
              className={`${field} ${border("email")}`}
            />
            {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1" htmlFor="enq-phone">
              Phone <span className="text-red-500">*</span>
            </label>
            <div className={`flex rounded-lg border overflow-hidden ${border("phone")}`}>
              <span className="px-3 flex items-center bg-[#F8F6F0] text-sm text-[#475569] border-r border-[#E5E0D8]">+91</span>
              <input
                id="enq-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                value={values.phone}
                onChange={set("phone")}
                aria-invalid={!!errors.phone}
                className="flex-1 px-3 py-2.5 text-sm text-[#1B315B] focus:outline-none"
              />
            </div>
            {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
          </div>

          {showInterest && (
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1" htmlFor="enq-interest">
                {form.interestLabel}
              </label>
              <select id="enq-interest" value={interest} onChange={set("interest")} className={`${field} border-[#E5E0D8]`}>
                {options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
          )}

          {failure && (
            <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {failure}
            </p>
          )}

          <button
            type="submit"
            disabled={state === "sending"}
            className="w-full flex items-center justify-center gap-2 bg-[#C5A059] hover:bg-[#B08D48] disabled:opacity-60 text-[#1B315B] font-bold rounded-lg py-3 text-sm transition"
          >
            {state === "sending" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            {state === "sending" ? "Sending…" : form.buttonText}
          </button>
          {preview && <p className="text-[11px] text-center text-[#94A3B8]">Preview: nothing is sent.</p>}
        </form>
      )}
    </div>
  );
}
