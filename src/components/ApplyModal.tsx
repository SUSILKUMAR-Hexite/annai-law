"use client";

import React, { useState } from "react";
import { X, CheckCircle2, User, Phone, Mail, GraduationCap, Calendar, Sparkles, FileText, ArrowRight } from "lucide-react";

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ApplyModal({ isOpen, onClose }: ApplyModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    course: "B.A., LL.B. (Hons.) - 5 Years",
    qualification: "HSC / 12th Pass",
    percentage: "",
    city: "",
  });
  const [refId, setRefId] = useState("");

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      const generatedRef = "ACL-2026-" + Math.floor(10000 + Math.random() * 90000);
      setRefId(generatedRef);
      setStep(4);
    }
  };

  const resetForm = () => {
    setStep(1);
    setRefId("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] border border-[#E5E0D8] rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden text-[#0B132B]">
        {/* Modal Header */}
        <div className="bg-[#0B132B] text-white p-6 relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white p-1 flex items-center justify-center font-bold shrink-0 shadow-sm">
              <img src="/images/logo-icon.png" alt="Annai College of Law" className="w-full h-full object-contain" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-serif text-white">Online Admission Application</h2>
              <p className="text-[11px] text-[#C5A059] font-medium uppercase tracking-wider">
                Annai College of Law • Academic Year 2026-27
              </p>
            </div>
          </div>
          <button
            onClick={resetForm}
            className="w-8 h-8 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {step < 4 && (
            <div className="mb-6 flex items-center justify-between text-xs font-semibold text-[#64748B] border-b border-[#E5E0D8] pb-3">
              <span className={step >= 1 ? "text-[#C5A059] font-bold" : ""}>1. Personal Info</span>
              <span>•</span>
              <span className={step >= 2 ? "text-[#C5A059] font-bold" : ""}>2. Academic Details</span>
              <span>•</span>
              <span className={step >= 3 ? "text-[#C5A059] font-bold" : ""}>3. Review & Submit</span>
            </div>
          )}

          {step === 1 && (
            <form onSubmit={handleNextStep} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#0B132B] font-bold mb-1">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter candidate's full name"
                  className="w-full px-4 py-2.5 bg-white border border-[#E5E0D8] rounded-xl text-[#0B132B] focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#0B132B] font-bold mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 bg-white border border-[#E5E0D8] rounded-xl text-[#0B132B] focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-[#0B132B] font-bold mb-1">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="candidate@example.com"
                    className="w-full px-4 py-2.5 bg-white border border-[#E5E0D8] rounded-xl text-[#0B132B] focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#0B132B] font-bold mb-1">City / District *</label>
                <input
                  type="text"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="e.g. Thanjavur, Kumbakonam, Chennai"
                  className="w-full px-4 py-2.5 bg-white border border-[#E5E0D8] rounded-xl text-[#0B132B] focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="gold-btn px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md flex items-center gap-2"
                >
                  Continue to Course Selection <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleNextStep} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#0B132B] font-bold mb-1">Target Programme *</label>
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-white border border-[#E5E0D8] rounded-xl text-[#0B132B] focus:outline-none focus:border-[#C5A059]"
                >
                  <option>B.A., LL.B. (Hons.) - 5 Year Integrated</option>
                  <option>B.Com., LL.B. (Hons.) - 5 Year Integrated</option>
                  <option>LL.B. - Three Year Degree</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#0B132B] font-bold mb-1">Highest Qualification *</label>
                  <select
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-white border border-[#E5E0D8] rounded-xl text-[#0B132B] focus:outline-none focus:border-[#C5A059]"
                  >
                    <option>HSC (10+2 Pass)</option>
                    <option>CBSE / ISC 12th</option>
                    <option>Bachelor Degree (Graduation)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#0B132B] font-bold mb-1">Percentage Obtained (%) *</label>
                  <input
                    type="text"
                    name="percentage"
                    required
                    value={formData.percentage}
                    onChange={handleChange}
                    placeholder="e.g. 78%"
                    className="w-full px-4 py-2.5 bg-white border border-[#E5E0D8] rounded-xl text-[#0B132B] focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-2.5 bg-slate-200 text-[#0B132B] rounded-xl font-bold text-xs"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="gold-btn px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md flex items-center gap-2"
                >
                  Review Application <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleNextStep} className="space-y-4 text-xs">
              <div className="bg-white p-4 rounded-xl border border-[#E5E0D8] space-y-2 text-[#0B132B]">
                <h3 className="font-bold border-b border-[#E5E0D8] pb-1 text-sm text-[#C5A059]">Application Summary</h3>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div><span className="text-[#64748B]">Applicant:</span> <strong>{formData.fullName}</strong></div>
                  <div><span className="text-[#64748B]">Mobile:</span> <strong>{formData.phone}</strong></div>
                  <div><span className="text-[#64748B]">Email:</span> <strong>{formData.email}</strong></div>
                  <div><span className="text-[#64748B]">City:</span> <strong>{formData.city}</strong></div>
                  <div className="col-span-2"><span className="text-[#64748B]">Course:</span> <strong className="text-[#C5A059]">{formData.course}</strong></div>
                  <div><span className="text-[#64748B]">Marks:</span> <strong>{formData.percentage} ({formData.qualification})</strong></div>
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-2.5 bg-slate-200 text-[#0B132B] rounded-xl font-bold text-xs"
                >
                  Edit
                </button>
                <button
                  type="submit"
                  className="gold-btn px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md flex items-center gap-2"
                >
                  Submit Application Now
                </button>
              </div>
            </form>
          )}

          {step === 4 && (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-serif text-[#0B132B]">Application Submitted!</h3>
              <p className="text-xs text-[#64748B] max-w-sm mx-auto">
                Thank you for applying to Annai College of Law. Your application reference number is:
              </p>
              <div className="text-lg font-mono font-bold text-[#C5A059] bg-[#0B132B] py-2 px-4 rounded-lg inline-block">
                {refId}
              </div>
              <p className="text-[11px] text-[#64748B]">
                Our Admissions Desk will call you shortly regarding document submission.
              </p>
              <div className="pt-4">
                <button
                  onClick={resetForm}
                  className="navy-btn px-6 py-2.5 rounded-xl font-bold text-xs"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
