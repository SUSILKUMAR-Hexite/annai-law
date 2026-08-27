"use client";

import React from "react";
import { X } from "lucide-react";
import NPFInlineForm from "@/components/NPFInlineForm";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EnquiryModal({ isOpen, onClose }: EnquiryModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-[#E5E0D8] w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-[#0B132B] p-4 sm:p-5 border-b border-[#C5A059]/40 flex justify-between items-center shrink-0">
          <div>
            <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest block mb-0.5">
              Annai College of Law
            </span>
            <h2 className="text-lg font-bold font-serif text-white">Admission Enquiry Desk</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white transition rounded-lg hover:bg-slate-800"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - Official NoPaperForms Form Widget */}
        <div className="p-4 overflow-y-auto flex-grow">
          <NPFInlineForm height="480px" />
        </div>
      </div>
    </div>
  );
}
