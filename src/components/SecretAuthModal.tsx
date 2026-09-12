"use client";

import React, { useState } from "react";
import { Lock, Key, ShieldCheck, X, AlertCircle, ArrowRight } from "lucide-react";

interface SecretAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (credentials: { key: string; pin: string }) => void;
}

export default function SecretAuthModal({
  isOpen,
  onClose,
  onSuccess,
}: SecretAuthModalProps) {
  const [key, setKey] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/cms/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, pin }),
      });

      const data = await res.json();

      if (data.success) {
        onSuccess({ key, pin });
        setKey("");
        setPin("");
        onClose();
      } else {
        setError(data.message || "Invalid Secret Key or PIN");
      }
    } catch (err) {
      setError("Server error during authentication");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white border-2 border-[#C5A059] rounded-2xl shadow-2xl max-w-md w-full overflow-hidden text-[#1B315B]">
        {/* Header */}
        <div className="bg-[#1B315B] text-white p-6 relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059] flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold font-serif text-white">Secret CMS Access</h3>
            <p className="text-xs text-slate-300">Enter institution Key & PIN to edit live content</p>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-[#1B315B] flex items-center gap-1.5">
              <Key className="w-3.5 h-3.5 text-[#C5A059]" /> Secret Key
            </label>
            <input
              type="password"
              placeholder="Enter Secret Key"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg text-xs font-mono text-[#1B315B] focus:outline-none focus:border-[#C5A059]"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-[#1B315B] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" /> Secret PIN
            </label>
            <input
              type="password"
              placeholder="Enter Security PIN"
              maxLength={10}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg text-xs font-mono text-[#1B315B] focus:outline-none focus:border-[#C5A059]"
              required
            />
          </div>

          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg border border-[#E5E0D8] text-xs font-bold uppercase text-[#64748B] hover:bg-slate-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="gold-btn px-6 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-md"
            >
              {loading ? "Verifying..." : "Unlock CMS"} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
