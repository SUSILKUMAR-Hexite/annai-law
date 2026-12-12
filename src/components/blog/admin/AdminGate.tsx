"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Lock, LogOut, Loader2 } from "lucide-react";
import { clearCreds, credsServerSnapshot, credsSnapshot, setCreds, subscribeCreds } from "@/lib/blog/adminClient";
import { ToastProvider, inputCls } from "./ui";

export default function AdminGate({ children }: { children: React.ReactNode }) {
  const session = useSyncExternalStore(subscribeCreds, credsSnapshot, credsServerSnapshot);
  const [key, setKey] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);


  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/cms/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: key.trim(), pin: pin.trim() }),
      });
      if (!r.ok) throw new Error();
      setCreds({ key: key.trim(), pin: pin.trim() });
      setPin("");
    } catch {
      setError("Invalid Secret Key or PIN");
    } finally {
      setBusy(false);
    }
  };

  if (session === "ssr") return null;

  if (session === "out")
    return (
      <div className="min-h-screen bg-[#F8F6F0] flex items-center justify-center p-4">
        <form onSubmit={login} className="w-full max-w-sm bg-white rounded-2xl border border-[#E5E0D8] shadow-sm p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#1B315B]">
            <Lock className="w-5 h-5 text-[#C5A059]" />
            <h1 className="font-bold text-lg">Blog admin</h1>
          </div>
          <p className="text-xs text-[#64748B]">Log in with the same Secret Key and PIN as the site CMS.</p>
          <input className={inputCls} placeholder="Secret Key" autoComplete="off" value={key} onChange={(e) => setKey(e.target.value)} />
          <input className={inputCls} placeholder="Secret PIN" type="password" autoComplete="off" value={pin} onChange={(e) => setPin(e.target.value)} />
          {error && <p className="text-xs text-red-600">{error}</p>}
          <button disabled={busy || !key || !pin} className="w-full bg-[#1B315B] text-white rounded-lg py-2.5 text-sm font-semibold disabled:opacity-50 flex items-center justify-center gap-2">
            {busy && <Loader2 className="w-4 h-4 animate-spin" />} Log in
          </button>
          <Link href="/" className="block text-center text-xs text-[#64748B] hover:text-[#1B315B]">
            Back to the website
          </Link>
        </form>
      </div>
    );

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B]">
        <header className="bg-[#1B315B] text-white border-b-2 border-[#C5A059]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
            <Link href="/admin/blogs" className="font-bold">
              Annai College of Law <span className="text-[#C5A059]">· Blog admin</span>
            </Link>
            <div className="flex items-center gap-4 text-sm">
              <Link href="/blogs" target="_blank" className="text-slate-300 hover:text-white">
                View blog
              </Link>
              <button
                type="button"
                onClick={clearCreds}
                className="flex items-center gap-1 text-rose-300 hover:text-rose-200"
              >
                <LogOut className="w-4 h-4" /> Log out
              </button>
            </div>
          </div>
        </header>
        {children}
      </div>
    </ToastProvider>
  );
}
