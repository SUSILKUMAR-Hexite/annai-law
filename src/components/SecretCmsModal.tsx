"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  Building,
  GraduationCap,
  FileText,
  Newspaper,
  Calendar,
  Image as ImageIcon,
  HelpCircle,
  Save,
  Plus,
  Trash2,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Upload,
  LogOut,
  BookOpen,
  Award,
  Users,
  ShieldCheck,
  Scale,
  Search,
  ArrowUp,
  ArrowDown,
  Table,
  Zap,
  Heading,
  Type,
  Info,
  Edit3,
} from "lucide-react";

interface SecretCmsModalProps {
  isOpen: boolean;
  onClose: () => void;
  credentials: { key: string; pin: string };
  onContentUpdated?: () => void;
}

export default function SecretCmsModal({
  isOpen,
  onClose,
  credentials,
  onContentUpdated,
}: SecretCmsModalProps) {
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<string | null>(null);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [blogSearchQuery, setBlogSearchQuery] = useState("");
  const [sectionData, setSectionData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const getBackendSection = (secId: string) => {
    if (secId === "pages_about") return "about";
    if (secId === "pages_academics") return "academics";
    if (secId === "pages_admissions") return "admissions";
    if (secId === "pages_campus") return "campus";
    if (secId === "pages_studentLife") return "student_life";
    return secId;
  };

  useEffect(() => {
    if (selectedSection && isOpen) {
      const backendSec = getBackendSection(selectedSection);
      fetchSectionData(backendSec);
    }
  }, [selectedSection, isOpen]);

  if (!isOpen) return null;

  const fetchSectionData = async (sec: string) => {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/cms?section=${sec}`);
      const data = await res.json();
      if (data.success) {
        setSectionData(data.data);
      } else {
        setMessage({ type: "error", text: data.message || "Failed to load section data" });
      }
    } catch (err) {
      setMessage({ type: "error", text: "Error connecting to server" });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSection = async () => {
    if (!selectedSection || !sectionData) return;
    setSaving(true);
    setMessage(null);

    const backendSec = getBackendSection(selectedSection);

    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: credentials.key,
          pin: credentials.pin,
          section: backendSec,
          data: sectionData,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: data.message || `Changes saved live to '${backendSec}.json' successfully!` });
        if (onContentUpdated) onContentUpdated();
      } else {
        setMessage({ type: "error", text: data.message || "Failed to save updates" });
      }
    } catch (err) {
      setMessage({ type: "error", text: "Server error while saving content" });
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadJson = () => {
    if (!selectedSection || !sectionData) return;
    const backendSec = getBackendSection(selectedSection);
    const jsonStr = JSON.stringify(sectionData, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${backendSec}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("key", credentials.key);
    formData.append("pin", credentials.pin);
    formData.append("file", file);

    try {
      const res = await fetch("/api/cms/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.success && data.url) {
        callback(data.url);
        setMessage({ type: "success", text: "Image uploaded successfully!" });
      } else {
        setMessage({ type: "error", text: data.message || "Failed to upload image" });
      }
    } catch (err) {
      setMessage({ type: "error", text: "Error uploading image" });
    }
  };

  const SECTIONS = [
    {
      id: "site",
      title: "🏠 Home Landing Page (site.json)",
      icon: Building,
      desc: "Hero tagline, landing titles, subheads, phone, email & office hours.",
    },
    {
      id: "pages_about",
      title: "🏛️ About Us Pages (about.json)",
      icon: Users,
      desc: "College Profile, Vision & Mission, Management, Principal's Message, Recognition.",
      subTabs: [
        { id: "collegeProfile", label: "College Profile" },
        { id: "visionMission", label: "Vision & Mission" },
        { id: "management", label: "Management" },
        { id: "principalMessage", label: "Principal's Message" },
        { id: "recognition", label: "Recognition & Affiliation" },
      ],
    },
    {
      id: "programmes",
      title: "📚 Academic Programmes (programmes.json)",
      icon: GraduationCap,
      desc: "Degree courses (B.A. LL.B., B.Com. LL.B., LL.B. 3-Year), duration, eligibility.",
    },
    {
      id: "pages_academics",
      title: "🔬 Research & Academic Calendar (academics.json)",
      icon: BookOpen,
      desc: "Legal research focus areas and annual academic calendar milestone schedules.",
      subTabs: [
        { id: "research", label: "Legal Research" },
        { id: "academicCalendar", label: "Academic Calendar" },
      ],
    },
    {
      id: "pages_admissions",
      title: "📋 Admissions Desk (admissions.json)",
      icon: ShieldCheck,
      desc: "Eligibility criteria, Admission Process steps, Fees, Documents & Scholarships.",
      subTabs: [
        { id: "eligibility", label: "Eligibility" },
        { id: "admissionProcess", label: "Admission Process" },
        { id: "fees", label: "Fees Structure" },
        { id: "documents", label: "Required Documents" },
        { id: "scholarships", label: "Scholarships & Aid" },
      ],
    },
    {
      id: "pages_campus",
      title: "🏫 Campus Infrastructure (campus.json)",
      icon: Award,
      desc: "Law Library, Moot Court Hall, Classrooms, Hostel & Sports facilities.",
      subTabs: [
        { id: "library", label: "Law Library" },
        { id: "mootCourt", label: "Moot Court Hall" },
        { id: "classrooms", label: "Classrooms" },
        { id: "hostel", label: "Hostel" },
        { id: "sports", label: "Sports & Games" },
      ],
    },
    {
      id: "pages_studentLife",
      title: "🤝 Student Life & Legal Aid (student_life.json)",
      icon: Scale,
      desc: "Clubs & Committees, Seminars & Workshops, Legal Aid Cell activity.",
      subTabs: [
        { id: "clubs", label: "Clubs & Committees" },
        { id: "seminars", label: "Seminars & Workshops" },
        { id: "legalAid", label: "Legal Aid Cell" },
      ],
    },
    {
      id: "news",
      title: "📰 News & Announcements (news.json)",
      icon: Newspaper,
      desc: "Campus news items, official announcements, dates & descriptions.",
    },
    {
      id: "events",
      title: "🗓️ Upcoming Events (events.json)",
      icon: Calendar,
      desc: "Scheduled campus events, dates, locations, categories & agendas.",
    },
    {
      id: "blogs",
      title: "📖 Knowledge Center / Blogs (blogs.json + SEO)",
      icon: FileText,
      desc: "Guidance articles with FULL SEO Metadata, Meta titles, Descriptions, Keywords & Quick Answers.",
    },
    {
      id: "gallery",
      title: "🖼️ Campus Photo Gallery (gallery.json)",
      icon: ImageIcon,
      desc: "Campus photo gallery, categories, descriptions & image uploads.",
    },
    {
      id: "faqs",
      title: "❓ FAQs & Quick Answers (faqs.json)",
      icon: HelpCircle,
      desc: "Quick answer text box & accordion collapsible Q&A items.",
    },
  ];

  const currentSectionMeta = SECTIONS.find((s) => s.id === selectedSection);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white border-2 border-[#C5A059] rounded-2xl shadow-2xl max-w-5xl w-full h-[90vh] flex flex-col overflow-hidden text-[#0B132B]">
        {/* Top Bar Header */}
        <div className="bg-[#0B132B] text-white p-5 flex items-center justify-between border-b border-amber-600/30">
          <div className="flex items-center gap-3">
            {selectedSection && (
              <button
                onClick={() => {
                  setSelectedSection(null);
                  setActiveSubTab(null);
                }}
                className="p-2 rounded-lg bg-slate-800 text-[#C5A059] hover:bg-slate-700 transition"
                title="Back to Section Dashboard"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div>
              <h2 className="text-lg font-bold font-serif text-white">
                {currentSectionMeta ? `Editing: ${currentSectionMeta.title}` : "Secret CMS — Content Manager"}
              </h2>
              <p className="text-xs text-slate-300">
                {selectedSection
                  ? "Edit fields below and click 'Save Live Updates' to publish instantly"
                  : "Select a distinct category card below to edit its JSON content live"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-800 text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
              title="Lock CMS and exit"
            >
              <LogOut className="w-3.5 h-3.5" /> Lock & Exit
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white transition rounded-lg"
              title="Close CMS"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Message Banner */}
        {message && (
          <div
            className={`p-3 text-xs flex items-center justify-between px-6 border-b ${
              message.type === "success"
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : "bg-rose-50 text-rose-800 border-rose-200"
            }`}
          >
            <div className="flex items-center gap-2">
              {message.type === "success" ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span className="font-semibold">{message.text}</span>
            </div>
            <button onClick={() => setMessage(null)} className="text-xs opacity-70 hover:opacity-100">
              Dismiss
            </button>
          </div>
        )}

        {/* Modal Main Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#FAF8F5]">
          {!selectedSection ? (
            /* CMS DASHBOARD CATEGORY CARDS */
            <div className="space-y-6">
              <div className="text-center max-w-xl mx-auto space-y-1">
                <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest block">
                  Live Secret CMS Panel
                </span>
                <h3 className="text-2xl font-bold font-serif text-[#0B132B]">
                  Select Content File to Edit
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  return (
                    <button
                      key={sec.id}
                      onClick={() => {
                        setSelectedSection(sec.id);
                        if (sec.subTabs && sec.subTabs.length > 0) {
                          setActiveSubTab(sec.subTabs[0].id);
                        } else {
                          setActiveSubTab(null);
                        }
                      }}
                      className="bg-white p-5 rounded-xl border border-[#E5E0D8] text-left hover:border-[#C5A059] hover:shadow-lg transition group flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-2.5">
                        <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#0B132B] group-hover:text-[#C5A059] transition">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h4 className="text-base font-bold font-serif text-[#0B132B] group-hover:text-[#C5A059] transition">
                          {sec.title}
                        </h4>
                        <p className="text-xs text-[#64748B] leading-relaxed">{sec.desc}</p>
                      </div>

                      <div className="pt-2 text-xs font-bold text-[#C5A059] uppercase tracking-wider flex items-center gap-1 group-hover:underline">
                        Edit Content ➔
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : loading ? (
            /* LOADING STATE */
            <div className="flex flex-col items-center justify-center py-20 text-[#64748B] space-y-3">
              <div className="w-8 h-8 border-4 border-[#C5A059] border-t-transparent rounded-full animate-spin" />
              <p className="text-xs font-bold uppercase tracking-wider">Loading Section Data...</p>
            </div>
          ) : (
            /* SECTION EDITORS */
            <div className="space-y-6 max-w-4xl mx-auto">
              {/* SUB-TAB NAVIGATOR FOR PAGES SECTIONS */}
              {currentSectionMeta?.subTabs && (
                <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#E5E0D8]">
                  {currentSectionMeta.subTabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveSubTab(tab.id)}
                      className={`px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition border ${
                        activeSubTab === tab.id
                          ? "bg-[#0B132B] text-[#C5A059] border-[#0B132B] shadow-sm"
                          : "bg-white text-slate-700 border-[#E5E0D8] hover:border-[#C5A059]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}

              {/* 1. GENERAL SITE / HERO EDITOR (site.json) */}
              {selectedSection === "site" && sectionData && (
                <div className="space-y-6 bg-white p-6 rounded-xl border border-[#E5E0D8] shadow-sm">
                  <h3 className="font-bold text-sm uppercase text-[#C5A059] border-b border-[#E5E0D8] pb-2">
                    Main Landing Hero Section Copy
                  </h3>
                  <div className="grid grid-cols-1 gap-4 text-xs">
                    <div>
                      <label className="font-bold text-[#0B132B] block mb-1">Tagline</label>
                      <input
                        type="text"
                        value={sectionData.hero?.tagline || ""}
                        onChange={(e) =>
                          setSectionData({
                            ...sectionData,
                            hero: { ...sectionData.hero, tagline: e.target.value },
                          })
                        }
                        className="w-full p-2.5 border rounded bg-[#FAF8F5]"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-[#0B132B] block mb-1">Hero Title</label>
                      <input
                        type="text"
                        value={sectionData.hero?.title || ""}
                        onChange={(e) =>
                          setSectionData({
                            ...sectionData,
                            hero: { ...sectionData.hero, title: e.target.value },
                          })
                        }
                        className="w-full p-2.5 border rounded bg-[#FAF8F5]"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-[#0B132B] block mb-1">Subhead</label>
                      <textarea
                        rows={2}
                        value={sectionData.hero?.subhead || ""}
                        onChange={(e) =>
                          setSectionData({
                            ...sectionData,
                            hero: { ...sectionData.hero, subhead: e.target.value },
                          })
                        }
                        className="w-full p-2.5 border rounded bg-[#FAF8F5]"
                      />
                    </div>
                  </div>

                  <h3 className="font-bold text-sm uppercase text-[#C5A059] border-b border-[#E5E0D8] pb-2 pt-4">
                    Landing About Section Copy
                  </h3>
                  <div className="grid grid-cols-1 gap-4 text-xs">
                    <div>
                      <label className="font-bold text-[#0B132B] block mb-1">Headline</label>
                      <input
                        type="text"
                        value={sectionData.about?.headline || ""}
                        onChange={(e) =>
                          setSectionData({
                            ...sectionData,
                            about: { ...sectionData.about, headline: e.target.value },
                          })
                        }
                        className="w-full p-2.5 border rounded bg-[#FAF8F5]"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-[#0B132B] block mb-1">Paragraph 1</label>
                      <textarea
                        rows={3}
                        value={sectionData.about?.paragraph1 || ""}
                        onChange={(e) =>
                          setSectionData({
                            ...sectionData,
                            about: { ...sectionData.about, paragraph1: e.target.value },
                          })
                        }
                        className="w-full p-2.5 border rounded bg-[#FAF8F5]"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-[#0B132B] block mb-1">Paragraph 2</label>
                      <textarea
                        rows={3}
                        value={sectionData.about?.paragraph2 || ""}
                        onChange={(e) =>
                          setSectionData({
                            ...sectionData,
                            about: { ...sectionData.about, paragraph2: e.target.value },
                          })
                        }
                        className="w-full p-2.5 border rounded bg-[#FAF8F5]"
                      />
                    </div>
                  </div>

                  <h3 className="font-bold text-sm uppercase text-[#C5A059] border-b border-[#E5E0D8] pb-2 pt-4">
                    Contact & Hours
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="font-bold text-[#0B132B] block mb-1">Phone</label>
                      <input
                        type="text"
                        value={sectionData.contactInfo?.phone || ""}
                        onChange={(e) =>
                          setSectionData({
                            ...sectionData,
                            contactInfo: { ...sectionData.contactInfo, phone: e.target.value },
                          })
                        }
                        className="w-full p-2.5 border rounded bg-[#FAF8F5]"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-[#0B132B] block mb-1">Email</label>
                      <input
                        type="text"
                        value={sectionData.contactInfo?.email || ""}
                        onChange={(e) =>
                          setSectionData({
                            ...sectionData,
                            contactInfo: { ...sectionData.contactInfo, email: e.target.value },
                          })
                        }
                        className="w-full p-2.5 border rounded bg-[#FAF8F5]"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-[#0B132B] block mb-1">Campus Address</label>
                      <input
                        type="text"
                        value={sectionData.contactInfo?.address || ""}
                        onChange={(e) =>
                          setSectionData({
                            ...sectionData,
                            contactInfo: { ...sectionData.contactInfo, address: e.target.value },
                          })
                        }
                        className="w-full p-2.5 border rounded bg-[#FAF8F5]"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-[#0B132B] block mb-1">Office Hours</label>
                      <input
                        type="text"
                        value={sectionData.contactInfo?.hours || ""}
                        onChange={(e) =>
                          setSectionData({
                            ...sectionData,
                            contactInfo: { ...sectionData.contactInfo, hours: e.target.value },
                          })
                        }
                        className="w-full p-2.5 border rounded bg-[#FAF8F5]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* 2. DYNAMIC SUBPAGE EDITOR (UI Content only, clear human-friendly fields) */}
              {selectedSection?.startsWith("pages_") && sectionData && activeSubTab && (
                <div className="bg-white p-6 rounded-xl border border-[#E5E0D8] space-y-5 shadow-sm">
                  <div className="flex justify-between items-center border-b border-[#E5E0D8] pb-3">
                    <div>
                      <h3 className="font-bold text-sm uppercase text-[#C5A059] flex items-center gap-2">
                        <span>Editing Page Section:</span>
                        <span className="text-[#0B132B] font-serif capitalize">
                          {activeSubTab.replace(/([A-Z])/g, " $1").trim()}
                        </span>
                      </h3>
                      <p className="text-[11px] text-[#64748B] mt-0.5">
                        Changes here update live on the target website subpage immediately after saving.
                      </p>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#0B132B] bg-[#FAF8F5] px-3 py-1 rounded-lg border border-[#E5E0D8]">
                      {getBackendSection(selectedSection)}.json ➔ [{activeSubTab}]
                    </span>
                  </div>

                  {sectionData[activeSubTab] ? (
                    <div className="space-y-5 text-xs">
                      {/* HEADER BANNER FIELDS GROUP */}
                      <div className="bg-[#FAF8F5] p-4 rounded-xl border border-[#E5E0D8] space-y-3">
                        <h4 className="font-bold text-xs uppercase tracking-wider text-[#0B132B] border-b border-[#E5E0D8] pb-1.5 flex items-center justify-between">
                          <span>1. Page Header & Banner Copy</span>
                          <span className="text-[10px] text-[#C5A059] font-normal">Subpage Top Banner</span>
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {sectionData[activeSubTab].badge !== undefined && (
                            <div>
                              <label className="font-bold text-[#0B132B] block mb-1">Category Badge</label>
                              <input
                                type="text"
                                value={sectionData[activeSubTab].badge || ""}
                                onChange={(e) =>
                                  setSectionData({
                                    ...sectionData,
                                    [activeSubTab]: { ...sectionData[activeSubTab], badge: e.target.value },
                                  })
                                }
                                className="w-full p-2.5 border border-[#E5E0D8] rounded-lg bg-white"
                                placeholder="e.g. Institutional Heritage"
                              />
                            </div>
                          )}
                          {sectionData[activeSubTab].title !== undefined && (
                            <div>
                              <label className="font-bold text-[#0B132B] block mb-1">Page Title</label>
                              <input
                                type="text"
                                value={sectionData[activeSubTab].title || ""}
                                onChange={(e) =>
                                  setSectionData({
                                    ...sectionData,
                                    [activeSubTab]: { ...sectionData[activeSubTab], title: e.target.value },
                                  })
                                }
                                className="w-full p-2.5 border border-[#E5E0D8] rounded-lg bg-white font-bold"
                                placeholder="Page Heading Title"
                              />
                            </div>
                          )}
                        </div>
                        {sectionData[activeSubTab].subtitle !== undefined && (
                          <div>
                            <label className="font-bold text-[#0B132B] block mb-1">Page Subtitle / Tagline</label>
                            <textarea
                              rows={2}
                              value={sectionData[activeSubTab].subtitle || ""}
                              onChange={(e) =>
                                setSectionData({
                                  ...sectionData,
                                  [activeSubTab]: { ...sectionData[activeSubTab], subtitle: e.target.value },
                                })
                              }
                              className="w-full p-2.5 border border-[#E5E0D8] rounded-lg bg-white leading-relaxed"
                              placeholder="Brief description below title"
                            />
                          </div>
                        )}
                        {sectionData[activeSubTab].inShort !== undefined && (
                          <div>
                            <label className="font-bold text-[#0B132B] block mb-1">"In Short" Summary Card Text</label>
                            <textarea
                              rows={2}
                              value={sectionData[activeSubTab].inShort || ""}
                              onChange={(e) =>
                                setSectionData({
                                  ...sectionData,
                                  [activeSubTab]: { ...sectionData[activeSubTab], inShort: e.target.value },
                                })
                              }
                              className="w-full p-2.5 border border-[#E5E0D8] rounded-lg bg-white leading-relaxed"
                              placeholder="Key highlight summary box"
                            />
                          </div>
                        )}
                      </div>

                      {/* MAIN SECTION BODY CONTENT FIELDS */}
                      <div className="bg-white p-4 rounded-xl border border-[#E5E0D8] space-y-4">
                        <h4 className="font-bold text-xs uppercase tracking-wider text-[#0B132B] border-b border-[#E5E0D8] pb-1.5 flex items-center justify-between">
                          <span>2. Main Page Content & Sections</span>
                          <span className="text-[10px] text-[#C5A059] font-normal">Page Body Text</span>
                        </h4>

                        {Object.keys(sectionData[activeSubTab]).map((fieldKey) => {
                          // Skip top banner fields already rendered above
                          if (["badge", "title", "subtitle", "inShort"].includes(fieldKey)) return null;

                          const val = sectionData[activeSubTab][fieldKey];

                          // Format label text to human readable
                          const fieldLabel = fieldKey
                            .replace(/([A-Z])/g, " $1")
                            .replace(/^./, (str) => str.toUpperCase())
                            .trim();

                          if (Array.isArray(val)) {
                            return (
                              <div key={fieldKey} className="space-y-2 bg-[#FAF8F5] p-3 rounded-lg border border-[#E5E0D8]">
                                <div className="flex items-center justify-between">
                                  <label className="font-bold text-[#0B132B]">{fieldLabel} List Items</label>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const newList = [...val, "New List Item"];
                                      setSectionData({
                                        ...sectionData,
                                        [activeSubTab]: { ...sectionData[activeSubTab], [fieldKey]: newList },
                                      });
                                    }}
                                    className="px-2 py-1 bg-[#0B132B] text-[#C5A059] rounded text-[10px] font-bold"
                                  >
                                    + Add Item
                                  </button>
                                </div>
                                <div className="space-y-2">
                                  {val.map((item: string, itemIdx: number) => (
                                    <div key={itemIdx} className="flex items-center gap-2">
                                      <input
                                        type="text"
                                        value={item}
                                        onChange={(e) => {
                                          const newList = [...val];
                                          newList[itemIdx] = e.target.value;
                                          setSectionData({
                                            ...sectionData,
                                            [activeSubTab]: { ...sectionData[activeSubTab], [fieldKey]: newList },
                                          });
                                        }}
                                        className="flex-1 p-2 border border-[#E5E0D8] rounded bg-white text-xs"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const newList = val.filter((_: any, idx: number) => idx !== itemIdx);
                                          setSectionData({
                                            ...sectionData,
                                            [activeSubTab]: { ...sectionData[activeSubTab], [fieldKey]: newList },
                                          });
                                        }}
                                        className="px-2 py-1 bg-rose-100 text-rose-700 hover:bg-rose-200 rounded text-[10px] font-bold"
                                      >
                                        Delete
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            );
                          }

                          if (typeof val === "string") {
                            const isLong =
                              val.length > 50 ||
                              fieldKey.includes("content") ||
                              fieldKey.includes("vision") ||
                              fieldKey.includes("mission") ||
                              fieldKey.includes("quote") ||
                              fieldKey.includes("paragraph") ||
                              fieldKey.includes("notice") ||
                              fieldKey.includes("barCouncil") ||
                              fieldKey.includes("university") ||
                              fieldKey.includes("Rules") ||
                              fieldKey.includes("workOfCell");

                            return (
                              <div key={fieldKey}>
                                <label className="font-bold text-[#0B132B] block mb-1">
                                  {fieldLabel}
                                </label>
                                {isLong ? (
                                  <textarea
                                    rows={3}
                                    value={val}
                                    onChange={(e) =>
                                      setSectionData({
                                        ...sectionData,
                                        [activeSubTab]: {
                                          ...sectionData[activeSubTab],
                                          [fieldKey]: e.target.value,
                                        },
                                      })
                                    }
                                    className="w-full p-2.5 border border-[#E5E0D8] rounded-lg bg-[#FAF8F5] text-xs leading-relaxed"
                                  />
                                ) : (
                                  <input
                                    type="text"
                                    value={val}
                                    onChange={(e) =>
                                      setSectionData({
                                        ...sectionData,
                                        [activeSubTab]: {
                                          ...sectionData[activeSubTab],
                                          [fieldKey]: e.target.value,
                                        },
                                      })
                                    }
                                    className="w-full p-2.5 border border-[#E5E0D8] rounded-lg bg-[#FAF8F5] text-xs"
                                  />
                                )}
                              </div>
                            );
                          }

                          return null;
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-amber-50 text-amber-900 border border-amber-200 rounded text-xs">
                      No content key found for subpage: <strong>{activeSubTab}</strong>.
                    </div>
                  )}
                </div>
              )}

              {/* 3. PROGRAMMES EDITOR */}
              {selectedSection === "programmes" && Array.isArray(sectionData) && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-sm uppercase text-[#C5A059]">Academic Programmes List</h3>
                    <button
                      onClick={() =>
                        setSectionData([
                          ...sectionData,
                          {
                            id: `prog-${Date.now()}`,
                            category: "Undergraduate",
                            title: "New Degree Programme",
                            description: "Programme overview and course details...",
                            duration: "3 years (6 semesters)",
                            eligibility: "Eligibility requirements for admission...",
                            slug: `/courses/new-programme-${Date.now()}`,
                          },
                        ])
                      }
                      className="gold-btn px-4 py-2 rounded text-xs font-bold inline-flex items-center gap-1 shadow-sm"
                    >
                      <Plus className="w-4 h-4" /> Add New Programme
                    </button>
                  </div>

                  {sectionData.map((prog, idx) => (
                    <div key={prog.id || idx} className="bg-white p-6 rounded-xl border border-[#E5E0D8] space-y-4 shadow-sm">
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="font-bold text-sm text-[#0B132B]">Course #{idx + 1}: {prog.title || "Untitled"}</span>
                        <button
                          onClick={() => {
                            const updated = sectionData.filter((_, i) => i !== idx);
                            setSectionData(updated);
                          }}
                          className="text-rose-600 hover:text-rose-800 text-xs font-bold inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete Programme
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div>
                          <label className="font-bold block mb-1">Programme Title</label>
                          <input
                            type="text"
                            value={prog.title || ""}
                            onChange={(e) => {
                              const updated = [...sectionData];
                              updated[idx].title = e.target.value;
                              setSectionData(updated);
                            }}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div>
                          <label className="font-bold block mb-1">Category</label>
                          <input
                            type="text"
                            value={prog.category || "Undergraduate"}
                            onChange={(e) => {
                              const updated = [...sectionData];
                              updated[idx].category = e.target.value;
                              setSectionData(updated);
                            }}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div>
                          <label className="font-bold block mb-1">Duration</label>
                          <input
                            type="text"
                            value={prog.duration || ""}
                            onChange={(e) => {
                              const updated = [...sectionData];
                              updated[idx].duration = e.target.value;
                              setSectionData(updated);
                            }}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="font-bold block mb-1">Description Overview</label>
                          <textarea
                            rows={2}
                            value={prog.description || ""}
                            onChange={(e) => {
                              const updated = [...sectionData];
                              updated[idx].description = e.target.value;
                              setSectionData(updated);
                            }}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 4. BLOGS EDITOR (TITLE LIST + BLOCK CONTENT BUILDER) */}
              {selectedSection === "blogs" && Array.isArray(sectionData) && (
                <div className="space-y-6">
                  {/* CASE 1: TITLE LIST VIEW */}
                  {!editingBlogId ? (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-[#E5E0D8] shadow-sm">
                        <div>
                          <h3 className="font-bold text-sm uppercase text-[#C5A059] font-serif">
                            Knowledge Center Articles ({sectionData.length})
                          </h3>
                          <p className="text-[11px] text-[#64748B]">
                            Click any article title below to edit its full content blocks, placement, images & SEO.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const newId = `blog-${Date.now()}`;
                            const newBlog = {
                              id: newId,
                              category: "Law Admissions",
                              title: "New Article Title",
                              metaTitle: "New Article | Annai College of Law",
                              metaDescription: "Article summary for search engines...",
                              metaKeywords: "law college, admissions, llb",
                              slug: `new-article-${Date.now()}`,
                              excerpt: "Short article overview snippet...",
                              author: "Admissions Office",
                              readTime: "5 min read",
                              date: new Date().toISOString().split("T")[0],
                              image: "/images/students_campus.png",
                              blocks: [
                                {
                                  id: `blk-${Date.now()}-1`,
                                  type: "quickAnswer",
                                  text: "Quick summary answer text...",
                                },
                                {
                                  id: `blk-${Date.now()}-2`,
                                  type: "paragraph",
                                  text: "Main article paragraph content...",
                                },
                              ],
                            };
                            setSectionData([...sectionData, newBlog]);
                            setEditingBlogId(newId);
                          }}
                          className="gold-btn px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shadow-sm shrink-0"
                        >
                          <Plus className="w-4 h-4" /> Create New Blog Article
                        </button>
                      </div>

                      {/* SEARCH FILTER BAR */}
                      <div className="relative">
                        <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-3" />
                        <input
                          type="text"
                          value={blogSearchQuery}
                          onChange={(e) => setBlogSearchQuery(e.target.value)}
                          placeholder="Search articles by title, category, or author..."
                          className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#E5E0D8] rounded-xl text-xs text-[#0B132B] focus:outline-none focus:border-[#C5A059]"
                        />
                      </div>

                      {/* COMPACT TITLE LIST */}
                      <div className="space-y-3">
                        {sectionData
                          .filter(
                            (b: any) =>
                              !blogSearchQuery ||
                              (b.title && b.title.toLowerCase().includes(blogSearchQuery.toLowerCase())) ||
                              (b.category && b.category.toLowerCase().includes(blogSearchQuery.toLowerCase()))
                          )
                          .map((blog: any, idx: number) => (
                            <div
                              key={blog.id || idx}
                              className="bg-white p-4 sm:p-5 rounded-xl border border-[#E5E0D8] hover:border-[#C5A059] shadow-sm transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                            >
                              <div
                                onClick={() => setEditingBlogId(blog.id)}
                                className="space-y-1.5 cursor-pointer flex-1"
                              >
                                <div className="flex items-center gap-2 text-[10px] font-bold text-[#C5A059]">
                                  <span className="bg-[#FAF8F5] px-2 py-0.5 rounded border border-[#E5E0D8] uppercase tracking-wider">
                                    {blog.category || "General Law"}
                                  </span>
                                  <span>•</span>
                                  <span className="text-[#64748B] font-normal">{blog.date || "2026"}</span>
                                  {blog.author && (
                                    <>
                                      <span>•</span>
                                      <span className="text-[#64748B] font-normal">By {blog.author}</span>
                                    </>
                                  )}
                                </div>
                                <h4 className="font-bold font-serif text-sm sm:text-base text-[#0B132B] group-hover:text-[#C5A059] transition line-clamp-2">
                                  {blog.title || "Untitled Article"}
                                </h4>
                                <p className="text-xs text-[#64748B] line-clamp-1">
                                  {blog.excerpt || blog.metaDescription || "Click to edit article details and content blocks..."}
                                </p>
                              </div>

                              <div className="flex items-center gap-2 shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0 border-[#E5E0D8]">
                                <button
                                  type="button"
                                  onClick={() => setEditingBlogId(blog.id)}
                                  className="px-3.5 py-2 bg-[#0B132B] hover:bg-[#1A2544] text-[#C5A059] font-bold rounded-lg text-xs transition flex items-center gap-1.5"
                                >
                                  <Edit3 className="w-3.5 h-3.5" /> Edit Article & Blocks
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (confirm(`Delete blog "${blog.title}"?`)) {
                                      const updated = sectionData.filter((b: any) => b.id !== blog.id);
                                      setSectionData(updated);
                                    }
                                  }}
                                  className="p-2 text-rose-600 hover:text-rose-800 hover:bg-rose-50 rounded-lg text-xs transition"
                                  title="Delete Article"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  ) : (
                    /* CASE 2: SINGLE BLOG FULL CONTENT & BLOCK BUILDER */
                    (() => {
                      const blogIndex = sectionData.findIndex((b: any) => b.id === editingBlogId);
                      if (blogIndex === -1) {
                        return (
                          <div className="p-4 bg-amber-50 text-amber-900 border rounded text-xs">
                            Blog post not found.{" "}
                            <button onClick={() => setEditingBlogId(null)} className="underline font-bold">
                              Return to list
                            </button>
                          </div>
                        );
                      }

                      const activeBlog = sectionData[blogIndex];

                      // Ensure blog blocks array is initialized
                      const blocks: any[] =
                        activeBlog.blocks && Array.isArray(activeBlog.blocks)
                          ? activeBlog.blocks
                          : [
                              ...(activeBlog.quickAnswer
                                ? [{ id: `blk-qa`, type: "quickAnswer", text: activeBlog.quickAnswer }]
                                : []),
                              ...(activeBlog.content
                                ? [{ id: `blk-cnt`, type: "paragraph", text: activeBlog.content }]
                                : []),
                              ...(activeBlog.tableData?.headers
                                ? [
                                    {
                                      id: `blk-[#E5E0D8]tbl`,
                                      type: "table",
                                      title: "Comparison Table",
                                      headers: activeBlog.tableData.headers,
                                      rows: activeBlog.tableData.rows || [],
                                    },
                                  ]
                                : []),
                            ];

                      const updateBlogField = (field: string, val: any) => {
                        const updated = [...sectionData];
                        updated[blogIndex] = { ...updated[blogIndex], [field]: val };
                        setSectionData(updated);
                      };

                      const updateBlocks = (newBlocks: any[]) => {
                        const updated = [...sectionData];
                        updated[blogIndex] = { ...updated[blogIndex], blocks: newBlocks };
                        setSectionData(updated);
                      };

                      return (
                        <div className="space-y-6">
                          {/* TOP BAR: BACK TO BLOGS LIST */}
                          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-[#E5E0D8] shadow-sm">
                            <button
                              type="button"
                              onClick={() => setEditingBlogId(null)}
                              className="px-3 py-1.5 bg-[#FAF8F5] hover:bg-[#0B132B] hover:text-[#C5A059] text-[#0B132B] border border-[#E5E0D8] rounded-lg text-xs font-bold transition flex items-center gap-1.5"
                            >
                              <ArrowLeft className="w-4 h-4" /> Back to All Articles List
                            </button>
                            <span className="text-xs font-mono font-bold text-[#C5A059] bg-[#0B132B] px-3 py-1 rounded-lg">
                              Article #{blogIndex + 1} ID: {activeBlog.id}
                            </span>
                          </div>

                          {/* SECTION 1: SEO METADATA & ARTICLE HEADER SETTINGS */}
                          <div className="bg-white p-6 rounded-xl border border-[#E5E0D8] space-y-4 shadow-sm">
                            <h4 className="font-bold text-xs uppercase tracking-wider text-[#C5A059] border-b border-[#E5E0D8] pb-2 font-serif flex items-center justify-between">
                              <span>1. Article Header & Search Engine SEO Metadata</span>
                              <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                                🔍 Google SEO Optimized
                              </span>
                            </h4>

                            <div className="space-y-3 text-xs">
                              <div>
                                <label className="font-bold text-[#0B132B] block mb-1">Article Title (H1)</label>
                                <input
                                  type="text"
                                  value={activeBlog.title || ""}
                                  onChange={(e) => updateBlogField("title", e.target.value)}
                                  className="w-full p-2.5 border-2 border-[#C5A059]/50 rounded-lg font-bold text-sm bg-white"
                                />
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div>
                                  <label className="font-bold text-[#0B132B] block mb-1">Permalink / Slug</label>
                                  <input
                                    type="text"
                                    value={activeBlog.slug || activeBlog.id || ""}
                                    onChange={(e) => updateBlogField("slug", e.target.value)}
                                    className="w-full p-2.5 border border-[#E5E0D8] rounded-lg font-mono bg-[#FAF8F5]"
                                  />
                                </div>
                                <div>
                                  <label className="font-bold text-[#0B132B] block mb-1">Category Badge</label>
                                  <input
                                    type="text"
                                    value={activeBlog.category || ""}
                                    onChange={(e) => updateBlogField("category", e.target.value)}
                                    className="w-full p-2.5 border border-[#E5E0D8] rounded-lg bg-[#FAF8F5]"
                                  />
                                </div>
                              </div>

                              {/* SEO METADATA HIGHLIGHT BOX */}
                              <div className="p-4 bg-emerald-50/80 border border-emerald-300 rounded-xl space-y-3">
                                <div className="flex items-center gap-2 border-b border-emerald-200 pb-1.5">
                                  <Search className="w-4 h-4 text-emerald-700" />
                                  <label className="font-bold text-xs text-emerald-950 uppercase tracking-wider">
                                    SEO Meta Tags (Google Search Snippets)
                                  </label>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  <div className="md:col-span-2">
                                    <label className="font-bold text-emerald-950 block mb-1">SEO Title Tag (Meta Title)</label>
                                    <input
                                      type="text"
                                      value={activeBlog.metaTitle || activeBlog.title || ""}
                                      onChange={(e) => updateBlogField("metaTitle", e.target.value)}
                                      className="w-full p-2 border border-emerald-300 rounded-lg bg-white"
                                    />
                                  </div>
                                  <div className="md:col-span-2">
                                    <label className="font-bold text-emerald-950 block mb-1">SEO Meta Description</label>
                                    <textarea
                                      rows={2}
                                      value={activeBlog.metaDescription || activeBlog.excerpt || ""}
                                      onChange={(e) => updateBlogField("metaDescription", e.target.value)}
                                      className="w-full p-2 border border-emerald-300 rounded-lg bg-white"
                                    />
                                  </div>
                                  <div>
                                    <label className="font-bold text-emerald-950 block mb-1">Target Keywords</label>
                                    <input
                                      type="text"
                                      value={activeBlog.metaKeywords || ""}
                                      onChange={(e) => updateBlogField("metaKeywords", e.target.value)}
                                      className="w-full p-2 border border-emerald-300 rounded-lg bg-white"
                                    />
                                  </div>
                                  <div>
                                    <label className="font-bold text-emerald-950 block mb-1">Author Name</label>
                                    <input
                                      type="text"
                                      value={activeBlog.author || ""}
                                      onChange={(e) => updateBlogField("author", e.target.value)}
                                      className="w-full p-2 border border-emerald-300 rounded-lg bg-white"
                                    />
                                  </div>
                                </div>
                              </div>

                              {/* IMAGE & EXCERPT */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div>
                                  <label className="font-bold text-[#0B132B] block mb-1">Featured Hero Image URL</label>
                                  <div className="flex gap-2">
                                    <input
                                      type="text"
                                      value={activeBlog.image || ""}
                                      onChange={(e) => updateBlogField("image", e.target.value)}
                                      className="flex-1 p-2 border border-[#E5E0D8] rounded-lg bg-[#FAF8F5]"
                                    />
                                    <label className="px-3 py-2 bg-[#0B132B] text-[#C5A059] rounded-lg text-xs font-bold cursor-pointer hover:bg-slate-800 transition shrink-0 flex items-center gap-1">
                                      <Upload className="w-3.5 h-3.5" /> Upload
                                      <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(e) =>
                                          handleFileUpload(e, (url) => updateBlogField("image", url))
                                        }
                                      />
                                    </label>
                                  </div>
                                </div>
                                <div>
                                  <label className="font-bold text-[#0B132B] block mb-1">Estimated Read Time</label>
                                  <input
                                    type="text"
                                    value={activeBlog.readTime || "~10 min read"}
                                    onChange={(e) => updateBlogField("readTime", e.target.value)}
                                    className="w-full p-2 border border-[#E5E0D8] rounded-lg bg-[#FAF8F5]"
                                  />
                                </div>
                              </div>
                              <div>
                                <label className="font-bold text-[#0B132B] block mb-1">Short Excerpt / Card Summary</label>
                                <textarea
                                  rows={2}
                                  value={activeBlog.excerpt || ""}
                                  onChange={(e) => updateBlogField("excerpt", e.target.value)}
                                  className="w-full p-2 border border-[#E5E0D8] rounded-lg bg-[#FAF8F5]"
                                />
                              </div>
                            </div>
                          </div>

                          {/* SECTION 2: INTERACTIVE BLOCK BUILDER (DECIDE ORDER OF QUICK ANSWER, TABLE, HEADINGS, IMAGES) */}
                          <div className="bg-white p-6 rounded-xl border border-[#E5E0D8] space-y-4 shadow-sm">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E5E0D8] pb-3 gap-2">
                              <div>
                                <h4 className="font-bold text-xs uppercase tracking-wider text-[#C5A059] font-serif flex items-center gap-2">
                                  <span>2. Dynamic Article Content Block Builder</span>
                                </h4>
                                <p className="text-[11px] text-[#64748B]">
                                  Add and reorder elements (Quick Answer, Headings, Paragraphs, Data Tables, Images, Callouts) in any custom sequence you decide.
                                </p>
                              </div>
                              <span className="text-xs font-mono font-bold text-[#0B132B] bg-[#FAF8F5] px-2.5 py-1 rounded border border-[#E5E0D8] shrink-0">
                                {blocks.length} Content Blocks
                              </span>
                            </div>

                            {/* BLOCKS LIST */}
                            <div className="space-y-4">
                              {blocks.map((blk: any, blkIdx: number) => {
                                const moveUp = () => {
                                  if (blkIdx === 0) return;
                                  const updated = [...blocks];
                                  const temp = updated[blkIdx - 1];
                                  updated[blkIdx - 1] = updated[blkIdx];
                                  updated[blkIdx] = temp;
                                  updateBlocks(updated);
                                };

                                const moveDown = () => {
                                  if (blkIdx === blocks.length - 1) return;
                                  const updated = [...blocks];
                                  const temp = updated[blkIdx + 1];
                                  updated[blkIdx + 1] = updated[blkIdx];
                                  updated[blkIdx] = temp;
                                  updateBlocks(updated);
                                };

                                const deleteBlock = () => {
                                  const updated = blocks.filter((_, i) => i !== blkIdx);
                                  updateBlocks(updated);
                                };

                                return (
                                  <div
                                    key={blk.id || blkIdx}
                                    className="bg-[#FAF8F5] p-4 rounded-xl border border-[#E5E0D8] space-y-3 relative shadow-xs"
                                  >
                                    {/* BLOCK ITEM TOOLBAR HEADER */}
                                    <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-2 text-xs">
                                      <div className="flex items-center gap-2">
                                        <span className="w-5 h-5 rounded-full bg-[#0B132B] text-[#C5A059] font-bold text-[10px] flex items-center justify-center font-mono">
                                          {blkIdx + 1}
                                        </span>
                                        <span className="font-bold text-[#0B132B] uppercase tracking-wider flex items-center gap-1.5">
                                          {blk.type === "quickAnswer" && (
                                            <>
                                              <Zap className="w-3.5 h-3.5 text-[#C5A059]" /> ⚡ Quick Answer Box
                                            </>
                                          )}
                                          {blk.type === "heading" && (
                                            <>
                                              <Heading className="w-3.5 h-3.5 text-blue-600" /> Heading ({blk.level || "H2"})
                                            </>
                                          )}
                                          {blk.type === "paragraph" && (
                                            <>
                                              <Type className="w-3.5 h-3.5 text-slate-700" /> Paragraph Text
                                            </>
                                          )}
                                          {blk.type === "table" && (
                                            <>
                                              <Table className="w-3.5 h-3.5 text-purple-600" /> Data Table
                                            </>
                                          )}
                                          {blk.type === "image" && (
                                            <>
                                              <ImageIcon className="w-3.5 h-3.5 text-emerald-600" /> Image Block
                                            </>
                                          )}
                                          {blk.type === "callout" && (
                                            <>
                                              <Info className="w-3.5 h-3.5 text-amber-600" /> Callout / Note
                                            </>
                                          )}
                                        </span>
                                      </div>

                                      {/* REORDER & DELETE CONTROLS */}
                                      <div className="flex items-center gap-1">
                                        <button
                                          type="button"
                                          onClick={moveUp}
                                          disabled={blkIdx === 0}
                                          className="p-1 rounded bg-white hover:bg-slate-200 text-slate-700 disabled:opacity-30 border border-[#E5E0D8]"
                                          title="Move Up"
                                        >
                                          <ArrowUp className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={moveDown}
                                          disabled={blkIdx === blocks.length - 1}
                                          className="p-1 rounded bg-white hover:bg-slate-200 text-slate-700 disabled:opacity-30 border border-[#E5E0D8]"
                                          title="Move Down"
                                        >
                                          <ArrowDown className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={deleteBlock}
                                          className="p-1 rounded bg-rose-100 hover:bg-rose-200 text-rose-700 border border-rose-200 ml-1"
                                          title="Delete Block"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    </div>

                                    {/* BLOCK CONTENT FIELDS */}

                                    {/* 1. QUICK ANSWER BLOCK */}
                                    {blk.type === "quickAnswer" && (
                                      <div className="bg-[#FFFDF5] p-3 rounded-lg border-l-4 border-[#C5A059] border border-[#E5E0D8] space-y-1">
                                        <label className="font-bold text-[#0B132B] text-[11px]">
                                          Quick Summary Box Text (Placed at position #{blkIdx + 1})
                                        </label>
                                        <textarea
                                          rows={3}
                                          value={blk.text || ""}
                                          onChange={(e) => {
                                            const updated = [...blocks];
                                            updated[blkIdx].text = e.target.value;
                                            updateBlocks(updated);
                                          }}
                                          className="w-full p-2 border border-[#E5E0D8] rounded bg-white text-xs"
                                        />
                                      </div>
                                    )}

                                    {/* 2. HEADING BLOCK */}
                                    {blk.type === "heading" && (
                                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                                        <div>
                                          <label className="font-bold text-[#0B132B] block mb-1">Heading Type</label>
                                          <select
                                            value={blk.level || "h2"}
                                            onChange={(e) => {
                                              const updated = [...blocks];
                                              updated[blkIdx].level = e.target.value;
                                              updateBlocks(updated);
                                            }}
                                            className="w-full p-2 border border-[#E5E0D8] rounded bg-white font-bold"
                                          >
                                            <option value="h1">H1 (Main Section)</option>
                                            <option value="h2">H2 (Sub Header)</option>
                                            <option value="h3">H3 (Minor Title)</option>
                                          </select>
                                        </div>
                                        <div className="sm:col-span-3">
                                          <label className="font-bold text-[#0B132B] block mb-1">Heading Text</label>
                                          <input
                                            type="text"
                                            value={blk.text || ""}
                                            onChange={(e) => {
                                              const updated = [...blocks];
                                              updated[blkIdx].text = e.target.value;
                                              updateBlocks(updated);
                                            }}
                                            className="w-full p-2 border border-[#E5E0D8] rounded bg-white font-serif font-bold"
                                          />
                                        </div>
                                      </div>
                                    )}

                                    {/* 3. PARAGRAPH BLOCK */}
                                    {blk.type === "paragraph" && (
                                      <div>
                                        <label className="font-bold text-[#0B132B] block mb-1 text-[11px]">
                                          Paragraph Body Text
                                        </label>
                                        <textarea
                                          rows={4}
                                          value={blk.text || ""}
                                          onChange={(e) => {
                                            const updated = [...blocks];
                                            updated[blkIdx].text = e.target.value;
                                            updateBlocks(updated);
                                          }}
                                          className="w-full p-2.5 border border-[#E5E0D8] rounded bg-white text-xs leading-relaxed"
                                        />
                                      </div>
                                    )}

                                    {/* 4. DATA TABLE BLOCK */}
                                    {blk.type === "table" && (
                                      <div className="space-y-3 text-xs bg-white p-3 rounded-lg border border-[#E5E0D8]">
                                        <div>
                                          <label className="font-bold text-[#0B132B] block mb-1">Table Title / Headline</label>
                                          <input
                                            type="text"
                                            value={blk.title || ""}
                                            onChange={(e) => {
                                              const updated = [...blocks];
                                              updated[blkIdx].title = e.target.value;
                                              updateBlocks(updated);
                                            }}
                                            placeholder="e.g. 5-Year vs 3-Year Comparison Table"
                                            className="w-full p-2 border border-[#E5E0D8] rounded bg-[#FAF8F5] font-bold"
                                          />
                                        </div>

                                        {/* TABLE HEADERS EDIT */}
                                        <div className="space-y-2">
                                          <div className="flex items-center justify-between">
                                            <label className="font-bold text-[#0B132B]">Table Columns (Headers)</label>
                                            <button
                                              type="button"
                                              onClick={() => {
                                                const updated = [...blocks];
                                                const headers = [...(updated[blkIdx].headers || []), "New Column"];
                                                updated[blkIdx].headers = headers;
                                                updateBlocks(updated);
                                              }}
                                              className="px-2 py-0.5 bg-[#0B132B] text-[#C5A059] rounded text-[10px] font-bold"
                                            >
                                              + Add Column
                                            </button>
                                          </div>
                                          <div className="flex flex-wrap gap-2">
                                            {(blk.headers || []).map((h: string, hIdx: number) => (
                                              <div key={hIdx} className="flex items-center gap-1 bg-[#FAF8F5] p-1 rounded border border-[#E5E0D8]">
                                                <input
                                                  type="text"
                                                  value={h}
                                                  onChange={(e) => {
                                                    const updated = [...blocks];
                                                    const newHeaders = [...updated[blkIdx].headers];
                                                    newHeaders[hIdx] = e.target.value;
                                                    updated[blkIdx].headers = newHeaders;
                                                    updateBlocks(updated);
                                                  }}
                                                  className="p-1 text-xs border rounded bg-white w-32 font-bold text-[#0B132B]"
                                                />
                                                <button
                                                  type="button"
                                                  onClick={() => {
                                                    const updated = [...blocks];
                                                    const newHeaders = updated[blkIdx].headers.filter((_: any, i: number) => i !== hIdx);
                                                    updated[blkIdx].headers = newHeaders;
                                                    updateBlocks(updated);
                                                  }}
                                                  className="text-rose-600 font-bold px-1 text-[10px]"
                                                >
                                                  ×
                                                </button>
                                              </div>
                                            ))}
                                          </div>
                                        </div>

                                        {/* TABLE ROWS EDIT */}
                                        <div className="space-y-2 pt-2 border-t border-[#E5E0D8]">
                                          <div className="flex items-center justify-between">
                                            <label className="font-bold text-[#0B132B]">Table Data Rows (Grid)</label>
                                            <button
                                              type="button"
                                              onClick={() => {
                                                const updated = [...blocks];
                                                const colsCount = (updated[blkIdx].headers || ["Col 1", "Col 2"]).length;
                                                const newRow = Array(colsCount).fill("Cell Data");
                                                const rows = [...(updated[blkIdx].rows || []), newRow];
                                                updated[blkIdx].rows = rows;
                                                updateBlocks(updated);
                                              }}
                                              className="px-2 py-0.5 bg-[#0B132B] text-[#C5A059] rounded text-[10px] font-bold"
                                            >
                                              + Add Row
                                            </button>
                                          </div>

                                          <div className="space-y-2 max-h-60 overflow-y-auto">
                                            {(blk.rows || []).map((row: string[], rIdx: number) => (
                                              <div key={rIdx} className="p-2 bg-[#FAF8F5] rounded border border-[#E5E0D8] space-y-1">
                                                <div className="flex items-center justify-between text-[10px] font-bold text-slate-600">
                                                  <span>Row #{rIdx + 1}</span>
                                                  <button
                                                    type="button"
                                                    onClick={() => {
                                                      const updated = [...blocks];
                                                      const newRows = updated[blkIdx].rows.filter((_: any, i: number) => i !== rIdx);
                                                      updated[blkIdx].rows = newRows;
                                                      updateBlocks(updated);
                                                    }}
                                                    className="text-rose-600 hover:underline"
                                                  >
                                                    Remove Row
                                                  </button>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                                  {row.map((cell: string, cIdx: number) => (
                                                    <input
                                                      key={cIdx}
                                                      type="text"
                                                      value={cell}
                                                      onChange={(e) => {
                                                        const updated = [...blocks];
                                                        const newRows = [...updated[blkIdx].rows];
                                                        const newCells = [...newRows[rIdx]];
                                                        newCells[cIdx] = e.target.value;
                                                        newRows[rIdx] = newCells;
                                                        updated[blkIdx].rows = newRows;
                                                        updateBlocks(updated);
                                                      }}
                                                      placeholder={`Col #${cIdx + 1}`}
                                                      className="p-1.5 border border-[#E5E0D8] rounded bg-white text-xs"
                                                    />
                                                  ))}
                                                </div>
                                              </div>
                                            ))}
                                          </div>
                                        </div>
                                      </div>
                                    )}

                                    {/* 5. IMAGE BLOCK */}
                                    {blk.type === "image" && (
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                                        <div className="sm:col-span-2">
                                          <label className="font-bold text-[#0B132B] block mb-1">Image URL</label>
                                          <div className="flex gap-2">
                                            <input
                                              type="text"
                                              value={blk.src || ""}
                                              onChange={(e) => {
                                                const updated = [...blocks];
                                                updated[blkIdx].src = e.target.value;
                                                updateBlocks(updated);
                                              }}
                                              className="flex-1 p-2 border border-[#E5E0D8] rounded bg-white"
                                            />
                                            <label className="px-3 py-1.5 bg-[#0B132B] text-[#C5A059] rounded text-xs font-bold cursor-pointer hover:bg-slate-800 shrink-0 flex items-center gap-1">
                                              <Upload className="w-3.5 h-3.5" /> Upload
                                              <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) =>
                                                  handleFileUpload(e, (url) => {
                                                    const updated = [...blocks];
                                                    updated[blkIdx].src = url;
                                                    updateBlocks(updated);
                                                  })
                                                }
                                              />
                                            </label>
                                          </div>
                                        </div>
                                        <div>
                                          <label className="font-bold text-[#0B132B] block mb-1">Caption</label>
                                          <input
                                            type="text"
                                            value={blk.caption || ""}
                                            onChange={(e) => {
                                              const updated = [...blocks];
                                              updated[blkIdx].caption = e.target.value;
                                              updateBlocks(updated);
                                            }}
                                            placeholder="Image subtitle caption"
                                            className="w-full p-2 border border-[#E5E0D8] rounded bg-white"
                                          />
                                        </div>
                                        <div>
                                          <label className="font-bold text-[#0B132B] block mb-1">Alt Text</label>
                                          <input
                                            type="text"
                                            value={blk.alt || ""}
                                            onChange={(e) => {
                                              const updated = [...blocks];
                                              updated[blkIdx].alt = e.target.value;
                                              updateBlocks(updated);
                                            }}
                                            placeholder="Image descriptive alt text"
                                            className="w-full p-2 border border-[#E5E0D8] rounded bg-white"
                                          />
                                        </div>
                                      </div>
                                    )}

                                    {/* 6. CALLOUT BLOCK */}
                                    {blk.type === "callout" && (
                                      <div className="space-y-2 text-xs bg-[#FAF8F5] p-3 rounded-lg border border-[#E5E0D8]">
                                        <div>
                                          <label className="font-bold text-[#0B132B] block mb-1">Callout Title</label>
                                          <input
                                            type="text"
                                            value={blk.title || ""}
                                            onChange={(e) => {
                                              const updated = [...blocks];
                                              updated[blkIdx].title = e.target.value;
                                              updateBlocks(updated);
                                            }}
                                            placeholder="e.g. Important Admission Rule"
                                            className="w-full p-2 border border-[#E5E0D8] rounded bg-white font-bold"
                                          />
                                        </div>
                                        <div>
                                          <label className="font-bold text-[#0B132B] block mb-1">Callout Text</label>
                                          <textarea
                                            rows={2}
                                            value={blk.text || ""}
                                            onChange={(e) => {
                                              const updated = [...blocks];
                                              updated[blkIdx].text = e.target.value;
                                              updateBlocks(updated);
                                            }}
                                            className="w-full p-2 border border-[#E5E0D8] rounded bg-white"
                                          />
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>

                            {/* + ADD NEW BLOCK TOOLBAR */}
                            <div className="pt-4 border-t border-[#E5E0D8] space-y-2">
                              <label className="font-bold text-xs uppercase tracking-wider text-[#0B132B] block">
                                + Add Content Block to Article:
                              </label>
                              <div className="flex flex-wrap gap-2 text-xs">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateBlocks([
                                      ...blocks,
                                      { id: `blk-${Date.now()}`, type: "heading", level: "h2", text: "New H2 Heading" },
                                    ])
                                  }
                                  className="px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-900 font-bold rounded-lg border border-blue-200 flex items-center gap-1"
                                >
                                  <Heading className="w-3.5 h-3.5 text-blue-600" /> + Heading (H2/H3)
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateBlocks([
                                      ...blocks,
                                      { id: `blk-${Date.now()}`, type: "paragraph", text: "New paragraph body text..." },
                                    ])
                                  }
                                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold rounded-lg border border-slate-300 flex items-center gap-1"
                                >
                                  <Type className="w-3.5 h-3.5 text-slate-700" /> + Paragraph Text
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateBlocks([
                                      ...blocks,
                                      { id: `blk-${Date.now()}`, type: "quickAnswer", text: "Quick summary key answer box..." },
                                    ])
                                  }
                                  className="px-3 py-2 bg-[#FFFDF5] hover:bg-amber-100 text-amber-950 font-bold rounded-lg border border-[#C5A059] flex items-center gap-1"
                                >
                                  <Zap className="w-3.5 h-3.5 text-[#C5A059]" /> + Quick Answer Box
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateBlocks([
                                      ...blocks,
                                      {
                                        id: `blk-${Date.now()}`,
                                        type: "table",
                                        title: "New Comparison Table",
                                        headers: ["Parameter", "Details", "Notes"],
                                        rows: [
                                          ["Item 1", "Value 1", "Note 1"],
                                          ["Item 2", "Value 2", "Note 2"],
                                        ],
                                      },
                                    ])
                                  }
                                  className="px-3 py-2 bg-purple-50 hover:bg-purple-100 text-purple-900 font-bold rounded-lg border border-purple-200 flex items-center gap-1"
                                >
                                  <Table className="w-3.5 h-3.5 text-purple-600" /> + Data Table
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateBlocks([
                                      ...blocks,
                                      {
                                        id: `blk-${Date.now()}`,
                                        type: "image",
                                        src: "/images/students_campus.png",
                                        caption: "Campus view",
                                        alt: "Campus photo",
                                      },
                                    ])
                                  }
                                  className="px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold rounded-lg border border-emerald-200 flex items-center gap-1"
                                >
                                  <ImageIcon className="w-3.5 h-3.5 text-emerald-600" /> + Image Block
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateBlocks([
                                      ...blocks,
                                      { id: `blk-${Date.now()}`, type: "callout", title: "Important Notice", text: "Callout text details..." },
                                    ])
                                  }
                                  className="px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold rounded-lg border border-amber-200 flex items-center gap-1"
                                >
                                  <Info className="w-3.5 h-3.5 text-amber-600" /> + Callout / Note Box
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()
                  )}
                </div>
              )}

              {/* 5. NEWS EDITOR */}
              {selectedSection === "news" && Array.isArray(sectionData) && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-sm uppercase text-[#C5A059]">News & Announcements</h3>
                    <button
                      onClick={() =>
                        setSectionData([
                          ...sectionData,
                          {
                            id: `news-${Date.now()}`,
                            type: "news",
                            title: "New Campus News Item",
                            description: "Details regarding announcement...",
                            date: "5 Jan 2026",
                          },
                        ])
                      }
                      className="gold-btn px-4 py-2 rounded text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" /> Add News Item
                    </button>
                  </div>

                  {sectionData.map((item, idx) => (
                    <div key={item.id || idx} className="bg-white p-6 rounded-xl border border-[#E5E0D8] space-y-4">
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="font-bold text-sm text-[#0B132B]">News #{idx + 1}</span>
                        <button
                          onClick={() => {
                            const updated = sectionData.filter((_, i) => i !== idx);
                            setSectionData(updated);
                          }}
                          className="text-rose-600 text-xs font-bold inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div>
                          <label className="font-bold block mb-1">Title</label>
                          <input
                            type="text"
                            value={item.title}
                            onChange={(e) => {
                              const updated = [...sectionData];
                              updated[idx].title = e.target.value;
                              setSectionData(updated);
                            }}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div>
                          <label className="font-bold block mb-1">Date</label>
                          <input
                            type="text"
                            value={item.date}
                            onChange={(e) => {
                              const updated = [...sectionData];
                              updated[idx].date = e.target.value;
                              setSectionData(updated);
                            }}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="font-bold block mb-1">Description</label>
                          <textarea
                            rows={3}
                            value={item.description}
                            onChange={(e) => {
                              const updated = [...sectionData];
                              updated[idx].description = e.target.value;
                              setSectionData(updated);
                            }}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 6. EVENTS EDITOR */}
              {selectedSection === "events" && Array.isArray(sectionData) && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-sm uppercase text-[#C5A059]">Upcoming Events</h3>
                    <button
                      onClick={() =>
                        setSectionData([
                          ...sectionData,
                          {
                            id: `event-${Date.now()}`,
                            day: "15",
                            month: "Sep",
                            category: "Seminar",
                            title: "New College Seminar",
                            description: "Event agenda and details...",
                            location: "Annai College of Law campus",
                          },
                        ])
                      }
                      className="gold-btn px-4 py-2 rounded text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" /> Add Event
                    </button>
                  </div>

                  {sectionData.map((ev, idx) => (
                    <div key={ev.id || idx} className="bg-white p-6 rounded-xl border border-[#E5E0D8] space-y-4">
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="font-bold text-sm text-[#0B132B]">Event #{idx + 1}</span>
                        <button
                          onClick={() => {
                            const updated = sectionData.filter((_, i) => i !== idx);
                            setSectionData(updated);
                          }}
                          className="text-rose-600 text-xs font-bold inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                        <div>
                          <label className="font-bold block mb-1">Title</label>
                          <input
                            type="text"
                            value={ev.title}
                            onChange={(e) => {
                              const updated = [...sectionData];
                              updated[idx].title = e.target.value;
                              setSectionData(updated);
                            }}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div>
                          <label className="font-bold block mb-1">Day Date (e.g. 15)</label>
                          <input
                            type="text"
                            value={ev.day}
                            onChange={(e) => {
                              const updated = [...sectionData];
                              updated[idx].day = e.target.value;
                              setSectionData(updated);
                            }}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div>
                          <label className="font-bold block mb-1">Month Badge (e.g. Jun)</label>
                          <input
                            type="text"
                            value={ev.month}
                            onChange={(e) => {
                              const updated = [...sectionData];
                              updated[idx].month = e.target.value;
                              setSectionData(updated);
                            }}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div className="md:col-span-3">
                          <label className="font-bold block mb-1">Description</label>
                          <textarea
                            rows={2}
                            value={ev.description}
                            onChange={(e) => {
                              const updated = [...sectionData];
                              updated[idx].description = e.target.value;
                              setSectionData(updated);
                            }}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 7. GALLERY EDITOR */}
              {selectedSection === "gallery" && Array.isArray(sectionData) && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-sm uppercase text-[#C5A059]">Campus Photo Gallery</h3>
                    <button
                      onClick={() =>
                        setSectionData([
                          ...sectionData,
                          {
                            id: `gal-${Date.now()}`,
                            title: "New Campus Facility",
                            desc: "Photo description...",
                            category: "Campus",
                            image: "/images/campus_aerial.png",
                          },
                        ])
                      }
                      className="gold-btn px-4 py-2 rounded text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" /> Add Photo Item
                    </button>
                  </div>

                  {sectionData.map((item, idx) => (
                    <div key={item.id || idx} className="bg-white p-6 rounded-xl border border-[#E5E0D8] space-y-4">
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="font-bold text-sm text-[#0B132B]">Gallery Item #{idx + 1}</span>
                        <button
                          onClick={() => {
                            const updated = sectionData.filter((_, i) => i !== idx);
                            setSectionData(updated);
                          }}
                          className="text-rose-600 text-xs font-bold inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div>
                          <label className="font-bold block mb-1">Title</label>
                          <input
                            type="text"
                            value={item.title}
                            onChange={(e) => {
                              const updated = [...sectionData];
                              updated[idx].title = e.target.value;
                              setSectionData(updated);
                            }}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div>
                          <label className="font-bold block mb-1">Category Tab</label>
                          <input
                            type="text"
                            value={item.category}
                            onChange={(e) => {
                              const updated = [...sectionData];
                              updated[idx].category = e.target.value;
                              setSectionData(updated);
                            }}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 8. FAQS EDITOR */}
              {selectedSection === "faqs" && sectionData && (
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-xl border border-[#E5E0D8] space-y-3">
                    <h3 className="font-bold text-sm uppercase text-[#C5A059] border-b pb-2">
                      Quick Answer Banner
                    </h3>
                    <textarea
                      rows={3}
                      value={sectionData.quickAnswer || ""}
                      onChange={(e) => setSectionData({ ...sectionData, quickAnswer: e.target.value })}
                      className="w-full p-2.5 border rounded bg-[#FAF8F5] text-xs"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-sm uppercase text-[#C5A059]">Accordion FAQ Items</h3>
                      <button
                        onClick={() =>
                          setSectionData({
                            ...sectionData,
                            items: [
                              ...(sectionData.items || []),
                              {
                                id: `faq-${Date.now()}`,
                                question: "New Question?",
                                answer: "Detailed answer text...",
                              },
                            ],
                          })
                        }
                        className="gold-btn px-4 py-2 rounded text-xs font-bold inline-flex items-center gap-1"
                      >
                        <Plus className="w-4 h-4" /> Add FAQ Item
                      </button>
                    </div>

                    {sectionData.items?.map((faq: any, idx: number) => (
                      <div key={faq.id || idx} className="bg-[#FAF8F5] p-6 rounded-xl border border-[#E5E0D8] space-y-4">
                        <div className="flex justify-between items-center border-b pb-2">
                          <span className="font-bold text-sm text-[#0B132B]">Question #{idx + 1}</span>
                          <button
                            onClick={() => {
                              const updated = sectionData.items.filter((_: any, i: number) => i !== idx);
                              setSectionData({ ...sectionData, items: updated });
                            }}
                            className="text-rose-600 text-xs font-bold inline-flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Delete
                          </button>
                        </div>

                        <div className="space-y-3 text-xs">
                          <div>
                            <label className="font-bold block mb-1">Question</label>
                            <input
                              type="text"
                              value={faq.question}
                              onChange={(e) => {
                                const updated = [...sectionData.items];
                                updated[idx].question = e.target.value;
                                setSectionData({ ...sectionData, items: updated });
                              }}
                              className="w-full p-2 border rounded bg-white"
                            />
                          </div>
                          <div>
                            <label className="font-bold block mb-1">Answer</label>
                            <textarea
                              rows={3}
                              value={faq.answer}
                              onChange={(e) => {
                                const updated = [...sectionData.items];
                                updated[idx].answer = e.target.value;
                                setSectionData({ ...sectionData, items: updated });
                              }}
                              className="w-full p-2 border rounded bg-white"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Bar Footer */}
        {selectedSection && (
          <div className="bg-[#0B132B] p-4 px-6 border-t border-slate-800 flex justify-between items-center">
            <button
              onClick={() => {
                setSelectedSection(null);
                setActiveSubTab(null);
              }}
              className="px-4 py-2 rounded border border-slate-700 text-slate-300 hover:text-white text-xs font-bold uppercase"
            >
              ← Back to Section Dashboard
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={handleDownloadJson}
                className="px-4 py-2.5 rounded border border-[#C5A059]/40 text-[#C5A059] hover:bg-[#C5A059]/10 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition"
                title="Download updated JSON file to commit to git manually"
              >
                📥 Download JSON
              </button>

              <button
                onClick={handleSaveSection}
                disabled={saving}
                className="gold-btn px-6 py-2.5 rounded font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-lg"
              >
                <Save className="w-4 h-4" />
                {saving ? "Saving..." : "Save Live Updates"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
