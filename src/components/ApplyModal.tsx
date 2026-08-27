"use client";

import React from "react";
import { X } from "lucide-react";
import NPFInlineForm from "@/components/NPFInlineForm";

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ApplyModal({ isOpen, onClose }: ApplyModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] border border-[#E5E0D8] rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden text-[#0B132B] flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-[#0B132B] text-white p-4 sm:p-5 relative flex items-center justify-between shrink-0 border-b border-[#C5A059]/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white p-1 flex items-center justify-center font-bold shrink-0 shadow-sm">
              <img src="/images/logo-icon.png" alt="Annai College of Law" className="w-full h-full object-contain" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold font-serif text-white">Online Admission Application</h2>
              <p className="text-[10px] sm:text-[11px] text-[#C5A059] font-medium uppercase tracking-wider">
                Annai College of Law • Powered by NoPaperForms
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - Official NoPaperForms Form Widget */}
        <div className="p-2 sm:p-4 overflow-y-auto flex-grow bg-white">
          <NPFInlineForm height="680px" />
        </div>
      </div>
    </div>
  );
}
