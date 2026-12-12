"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, X, XCircle } from "lucide-react";

// ─── Toasts ───────────────────────────────────────────────────────────────

type Toast = { id: number; kind: "ok" | "error"; text: string };
const ToastCtx = createContext<(kind: Toast["kind"], text: string) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [list, setList] = useState<Toast[]>([]);
  const push = useCallback((kind: Toast["kind"], text: string) => {
    const id = Date.now() + Math.random();
    setList((l) => [...l, { id, kind, text }]);
    setTimeout(() => setList((l) => l.filter((t) => t.id !== id)), kind === "error" ? 7000 : 3500);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] space-y-2 w-[min(92vw,380px)]" aria-live="polite">
        {list.map((t) => (
          <div
            key={t.id}
            role={t.kind === "error" ? "alert" : "status"}
            className={`flex items-start gap-2 rounded-xl px-4 py-3 shadow-lg text-sm border ${
              t.kind === "error" ? "bg-red-50 border-red-200 text-red-800" : "bg-emerald-50 border-emerald-200 text-emerald-800"
            }`}
          >
            {t.kind === "error" ? <XCircle className="w-4 h-4 mt-0.5 shrink-0" /> : <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />}
            <span className="flex-1">{t.text}</span>
            <button type="button" aria-label="Dismiss" onClick={() => setList((l) => l.filter((x) => x.id !== t.id))}>
              <X className="w-4 h-4 opacity-60" />
            </button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

// ─── Form bits ────────────────────────────────────────────────────────────

export const inputCls =
  "w-full rounded-lg border border-[#E5E0D8] bg-white px-3 py-2 text-sm text-[#1B315B] focus:outline-none focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/30";

export function Field({
  label,
  hint,
  required,
  count,
  max,
  children,
}: {
  label: string;
  hint?: React.ReactNode;
  required?: boolean;
  count?: number;
  max?: number;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1">
      <span className="flex items-center justify-between text-xs font-semibold text-[#475569]">
        <span>
          {label} {required && <span className="text-red-500">*</span>}
        </span>
        {count !== undefined && (
          <span className={max && count > max ? "text-red-600" : "text-[#94A3B8]"}>
            {count}
            {max ? ` / ${max}` : ""}
          </span>
        )}
      </span>
      {children}
      {hint && <span className="block text-[11px] text-[#64748B] leading-relaxed">{hint}</span>}
    </label>
  );
}

export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-2 text-sm text-[#1B315B]"
    >
      <span className={`w-10 h-6 rounded-full p-0.5 transition ${checked ? "bg-emerald-500" : "bg-slate-300"}`}>
        <span className={`block w-5 h-5 rounded-full bg-white shadow transition ${checked ? "translate-x-4" : ""}`} />
      </span>
      {label && <span>{label}</span>}
    </button>
  );
}

export function Button({
  variant = "primary",
  className = "",
  ...p
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "gold" | "ghost" | "danger" }) {
  const v = {
    primary: "bg-[#1B315B] text-white hover:bg-[#122342]",
    gold: "bg-[#C5A059] text-[#1B315B] hover:bg-[#B08D48]",
    ghost: "bg-white border border-[#E5E0D8] text-[#1B315B] hover:border-[#C5A059]",
    danger: "bg-red-600 text-white hover:bg-red-700",
  }[variant];
  return (
    <button
      type="button"
      {...p}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed ${v} ${className}`}
    />
  );
}

export function Modal({ title, onClose, children, wide }: { title: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="fixed inset-0 z-[90] bg-slate-950/60 flex items-center justify-center p-3" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title} className={`bg-white rounded-2xl shadow-2xl w-full ${wide ? "max-w-3xl" : "max-w-lg"} max-h-[92vh] flex flex-col`}>
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#E5E0D8]">
          <h2 className="font-bold text-[#1B315B]">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="text-[#64748B] hover:text-[#1B315B]">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
