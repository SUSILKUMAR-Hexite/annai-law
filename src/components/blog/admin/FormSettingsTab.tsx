"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Loader2, Plus, Save, Trash2 } from "lucide-react";
import { adminFetch } from "@/lib/blog/adminClient";
import type { EnquiryForm as FormConfig } from "@/lib/blog/core";
import EnquiryForm from "../EnquiryForm";
import { Button, Field, Switch, inputCls, useToast } from "./ui";

const TEXTS: { key: keyof FormConfig; label: string; max: number; area?: boolean }[] = [
  { key: "title", label: "Title", max: 60 },
  { key: "subtitle", label: "Subtitle", max: 200, area: true },
  { key: "buttonText", label: "Button text", max: 40 },
  { key: "interestLabel", label: "Interest question label", max: 60 },
  { key: "successTitle", label: "Success title", max: 60 },
  { key: "successMessage", label: "Success message", max: 300, area: true },
];

export default function FormSettingsTab() {
  const toast = useToast();
  const [form, setForm] = useState<FormConfig | null>(null);
  const [saving, setSaving] = useState(false);
  const [newOpt, setNewOpt] = useState("");

  useEffect(() => {
    adminFetch<{ form: FormConfig }>("/api/admin/blog-enquiry-form")
      .then((r) => setForm(r.form))
      .catch((e) => toast("error", e.message));
  }, [toast]);

  if (!form)
    return (
      <div className="py-16 text-center">
        <Loader2 className="w-5 h-5 animate-spin inline text-[#64748B]" />
      </div>
    );

  const set = <K extends keyof FormConfig>(k: K, v: FormConfig[K]) => setForm({ ...form, [k]: v });
  const opts = form.interestOptions;

  const addOpt = () => {
    const v = newOpt.trim().slice(0, 80);
    if (!v) return;
    if (opts.some((o) => o.toLowerCase() === v.toLowerCase())) return toast("error", "That option is already in the list");
    if (opts.length >= 30) return toast("error", "Up to 30 options");
    set("interestOptions", [...opts, v]);
    setNewOpt("");
  };
  const moveOpt = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= opts.length) return;
    const next = [...opts];
    [next[i], next[j]] = [next[j], next[i]];
    set("interestOptions", next);
  };

  const save = async () => {
    setSaving(true);
    try {
      const r = await adminFetch<{ form: FormConfig }>("/api/admin/blog-enquiry-form", { method: "PUT", body: JSON.stringify(form) });
      setForm(r.form);
      toast("ok", "Form settings saved");
    } catch (e) {
      toast("error", (e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="bg-white border border-[#E5E0D8] rounded-xl p-5 space-y-5">
        <div className="flex flex-wrap gap-6">
          <Switch checked={form.enabled} onChange={(v) => set("enabled", v)} label="Show the form beside articles" />
          <Switch checked={form.showInterest} onChange={(v) => set("showInterest", v)} label="Ask what they are interested in" />
        </div>
        {TEXTS.map((t) => {
          const v = String(form[t.key] ?? "");
          return (
            <Field key={t.key} label={t.label} count={v.length} max={t.max}>
              {t.area ? (
                <textarea className={inputCls} rows={2} maxLength={t.max} value={v} onChange={(e) => set(t.key, e.target.value as never)} />
              ) : (
                <input className={inputCls} maxLength={t.max} value={v} onChange={(e) => set(t.key, e.target.value as never)} />
              )}
            </Field>
          );
        })}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#475569]">Interest options ({opts.length} / 30)</p>
          <ul className="space-y-1.5">
            {opts.map((o, i) => (
              <li key={o + i} className="flex items-center gap-2">
                <input
                  className={inputCls}
                  maxLength={80}
                  value={o}
                  onChange={(e) => set("interestOptions", opts.map((x, j) => (j === i ? e.target.value : x)))}
                />
                <button type="button" onClick={() => moveOpt(i, -1)} disabled={i === 0} className="p-2 disabled:opacity-30" aria-label="Move up">
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => moveOpt(i, 1)} disabled={i === opts.length - 1} className="p-2 disabled:opacity-30" aria-label="Move down">
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => set("interestOptions", opts.filter((_, j) => j !== i))} className="p-2 text-red-600" aria-label="Remove">
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
          <div className="flex gap-2">
            <input
              className={inputCls}
              placeholder="Add an option, e.g. LL.M."
              maxLength={80}
              value={newOpt}
              onChange={(e) => setNewOpt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addOpt())}
            />
            <Button variant="ghost" onClick={addOpt}>
              <Plus className="w-4 h-4" /> Add
            </Button>
          </div>
        </div>
        <div className="flex justify-end">
          <Button variant="primary" onClick={save} disabled={saving}>
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save
          </Button>
        </div>
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#9A7A3A] mb-2">Live preview</p>
        <div className="lg:sticky lg:top-6">
          {form.enabled ? (
            <EnquiryForm form={form} preview />
          ) : (
            <p className="text-sm text-[#64748B] bg-white border border-dashed border-[#E5E0D8] rounded-xl p-6 text-center">
              The form is switched off, so nothing is shown beside articles.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
