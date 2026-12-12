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
  UserCheck,
  Mail,
  Download,
  Eye,
  EyeOff,
  Monitor,
  Smartphone,
  Clock,
  ChevronRight,
  Home,
} from "lucide-react";
import { DEFAULT_CMS_DATA } from "@/data/defaultCmsData";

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
  const [cmsMainTab, setCmsMainTab] = useState<"view" | "edit">("edit");
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<string | null>(null);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [blogSearchQuery, setBlogSearchQuery] = useState("");
  const [blogEditView, setBlogEditView] = useState<"edit" | "preview">("edit");
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");
  const [sectionData, setSectionData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [uploadingEventIdx, setUploadingEventIdx] = useState<number | null>(null);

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
      fetchSectionData(selectedSection);
    }
  }, [selectedSection, isOpen]);

  if (!isOpen) return null;

  const fetchSectionData = async (sec: string) => {
    setLoading(true);
    setMessage(null);

    const backendSec = getBackendSection(sec);
    try {
      const res = await fetch(`/api/cms?section=${backendSec}`);
      const data = await res.json();
      if (data.success) {
        // Fill in sections added after the CMS data was first saved (e.g. the Principal's message).
        if (backendSec === "about" && data.data) {
          for (const k of ["principalDesk", "faculty"]) {
            if (!data.data[k] && DEFAULT_CMS_DATA.about?.[k]) {
              data.data = { ...data.data, [k]: structuredClone(DEFAULT_CMS_DATA.about[k]) };
            }
          }
        }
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

    const payloadData = { ...sectionData };
    if (backendSec === "about") {
      if (payloadData.principalMessage) {
        payloadData.chairmanMessage = { ...payloadData.principalMessage };
      } else if (payloadData.chairmanMessage) {
        payloadData.principalMessage = { ...payloadData.chairmanMessage };
      }
    }

    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: credentials.key,
          pin: credentials.pin,
          section: backendSec,
          data: payloadData,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: data.message || "Content updated live successfully!" });
        window.dispatchEvent(new CustomEvent("cms-updated"));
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

  // Uploads one or more photos and appends them to an event's image list.
  const uploadEventImages = async (e: React.ChangeEvent<HTMLInputElement>, eventIdx: number) => {
    const input = e.target;
    const files = Array.from(input.files || []);
    if (files.length === 0) return;

    setUploadingEventIdx(eventIdx);
    const added: { src: string; caption: string }[] = [];
    let failed = 0;

    for (const file of files) {
      const formData = new FormData();
      formData.append("key", credentials.key);
      formData.append("pin", credentials.pin);
      formData.append("file", file);
      try {
        const res = await fetch("/api/cms/upload", { method: "POST", body: formData });
        const data = await res.json();
        if (data.success && data.url) {
          added.push({ src: data.url, caption: file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") });
        } else {
          failed++;
        }
      } catch {
        failed++;
      }
    }

    if (added.length > 0) {
      setSectionData((prev: any[]) =>
        prev.map((ev, i) =>
          i === eventIdx ? { ...ev, images: [...(Array.isArray(ev.images) ? ev.images : []), ...added] } : ev
        )
      );
    }
    setMessage(
      failed === 0
        ? { type: "success", text: `${added.length} image${added.length === 1 ? "" : "s"} uploaded. Remember to save.` }
        : { type: "error", text: `${added.length} uploaded, ${failed} failed.` }
    );
    setUploadingEventIdx(null);
    input.value = "";
  };

  const updateEventImages = (eventIdx: number, fn: (imgs: { src: string; caption?: string }[]) => { src: string; caption?: string }[]) => {
    setSectionData((prev: any[]) =>
      prev.map((ev, i) => (i === eventIdx ? { ...ev, images: fn(Array.isArray(ev.images) ? [...ev.images] : []) } : ev))
    );
  };

  const updateEventField = (eventIdx: number, field: string, value: any) => {
    setSectionData((prev: any[]) => prev.map((ev, i) => (i === eventIdx ? { ...ev, [field]: value } : ev)));
  };

  const updateEventList = <T,>(eventIdx: number, field: "speakers" | "highlights", fn: (items: T[]) => T[]) => {
    setSectionData((prev: any[]) =>
      prev.map((ev, i) => (i === eventIdx ? { ...ev, [field]: fn(Array.isArray(ev[field]) ? [...ev[field]] : []) } : ev))
    );
  };

  const moveEvent = (eventIdx: number, dir: -1 | 1) => {
    setSectionData((prev: any[]) => {
      const target = eventIdx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[eventIdx], next[target]] = [next[target], next[eventIdx]];
      return next;
    });
  };

  interface CmsSectionItem {
    id: string;
    title: string;
    icon: any;
    desc: string;
    subTabs?: { id: string; label: string }[];
  }

  const EDIT_SECTIONS: CmsSectionItem[] = [
    {
      id: "site",
      title: "🏠 Home Landing Page",
      icon: Building,
      desc: "Hero tagline, landing titles, subheads, phone, email & office hours.",
    },
    {
      id: "pages_about",
      title: "🏛️ About Us Pages",
      icon: Users,
      desc: "College Profile, Vision & Mission, Management, Chairman's & Principal's Messages, Faculty, Recognition.",
      subTabs: [
        { id: "collegeProfile", label: "College Profile" },
        { id: "visionMission", label: "Vision & Mission" },
        { id: "management", label: "Management" },
        { id: "principalMessage", label: "Chairman's Message" },
        { id: "principalDesk", label: "Principal's Message" },
        { id: "faculty", label: "Faculty Profiles" },
        { id: "recognition", label: "Recognition & Affiliation" },
      ],
    },
    {
      id: "programmes",
      title: "📚 Academic Programmes",
      icon: GraduationCap,
      desc: "Degree courses (B.A. LL.B., LL.B. 3-Year), duration, eligibility.",
    },
    {
      id: "pages_academics",
      title: "🔬 Research & Academic Calendar",
      icon: BookOpen,
      desc: "Legal research focus areas and annual academic calendar milestone schedules.",
      subTabs: [
        { id: "research", label: "Legal Research" },
        { id: "academicCalendar", label: "Academic Calendar" },
      ],
    },
    {
      id: "pages_admissions",
      title: "📋 Admissions Desk",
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
      title: "🏫 Campus Infrastructure",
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
      title: "🤝 Student Life & Legal Aid",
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
      title: "📰 News & Announcements",
      icon: Newspaper,
      desc: "Campus news items, official announcements, dates & descriptions.",
    },
    {
      id: "events",
      title: "🗓️ Upcoming Events",
      icon: Calendar,
      desc: "Scheduled campus events, dates, locations, categories & agendas.",
    },
    {
      id: "blogs",
      title: "📖 Blog (opens Blog admin)",
      icon: FileText,
      desc: "Articles, categories, the Enquire Now form and enquiries. Opens /admin/blogs in a new tab.",
    },
    {
      id: "gallery",
      title: "🖼️ Campus Photo Gallery",
      icon: ImageIcon,
      desc: "Campus photo gallery, categories, descriptions & image uploads.",
    },
    {
      id: "faqs",
      title: "❓ FAQs & Quick Answers",
      icon: HelpCircle,
      desc: "Quick answer text box & accordion collapsible Q&A items.",
    },
  ];

  const SECTIONS = EDIT_SECTIONS;

  const currentSectionMeta = SECTIONS.find((s) => s.id === selectedSection);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white border-2 border-[#C5A059] rounded-2xl shadow-2xl max-w-5xl w-full h-[90vh] flex flex-col overflow-hidden text-[#1B315B]">
        {/* Top Bar Header */}
        <div className="bg-[#1B315B] text-white p-5 flex items-center justify-between border-b border-amber-600/30">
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
                  : "Select View Submissions or Edit Content to get started"}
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
            className={`p-3 text-xs flex items-center justify-between px-6 border-b ${message.type === "success"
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
            /* CMS DASHBOARD MAIN CONTENT EDITING SECTIONS */
            <div className="space-y-6">
              <div className="text-center max-w-xl mx-auto space-y-1">
                <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest block">
                  Live Content Management
                </span>
                <h3 className="text-2xl font-bold font-serif text-[#1B315B]">
                  Select Content Section to Edit
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {EDIT_SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  return (
                    <button
                      key={sec.id}
                      onClick={() => {
                        if (sec.id === "blogs") {
                          // The blog now has its own admin. Same key + PIN.
                          try {
                            sessionStorage.setItem("annai_blog_admin", JSON.stringify({ key: credentials.key, pin: credentials.pin }));
                          } catch {}
                          window.open("/admin/blogs", "_blank");
                          return;
                        }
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
                        <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] text-[#C5A059] border border-[#E5E0D8] flex items-center justify-center group-hover:bg-[#1B315B] group-hover:text-[#C5A059] transition">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h4 className="text-base font-bold font-serif text-[#1B315B] group-hover:text-[#C5A059] transition">
                          {sec.title}
                        </h4>
                        <p className="text-xs text-[#64748B] leading-relaxed">{sec.desc}</p>
                      </div>

                      <div className="pt-2 text-xs font-bold text-[#C5A059] uppercase tracking-wider flex items-center gap-1 group-hover:underline">
                        {cmsMainTab === "view" ? "View Records ➔" : "Edit Content ➔"}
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
                  {currentSectionMeta.subTabs.map((tab: { id: string; label: string }) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveSubTab(tab.id)}
                      className={`px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition border ${activeSubTab === tab.id
                          ? "bg-[#1B315B] text-[#C5A059] border-[#1B315B] shadow-sm"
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
                      <label className="font-bold text-[#1B315B] block mb-1">Tagline</label>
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
                      <label className="font-bold text-[#1B315B] block mb-1">Hero Title</label>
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
                      <label className="font-bold text-[#1B315B] block mb-1">Subhead</label>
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
                      <label className="font-bold text-[#1B315B] block mb-1">Headline</label>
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
                      <label className="font-bold text-[#1B315B] block mb-1">Paragraph 1</label>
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
                      <label className="font-bold text-[#1B315B] block mb-1">Paragraph 2</label>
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

                  <h3 className="font-bold text-sm uppercase text-[#C5A059] border-b border-[#E5E0D8] pb-2 pt-4 flex items-center justify-between">
                    <span>Why Choose Annai Section</span>
                    <button
                      type="button"
                      onClick={() => {
                        const currentCards = sectionData.whyChoose?.cards || [];
                        const newCards = [...currentCards, { title: "New Feature", description: "Description of the feature" }];
                        setSectionData({
                          ...sectionData,
                          whyChoose: { ...sectionData.whyChoose, cards: newCards },
                        });
                      }}
                      className="px-2.5 py-1 bg-[#1B315B] text-[#C5A059] rounded text-[10px] font-bold"
                    >
                      + Add Card
                    </button>
                  </h3>
                  <div className="space-y-4 text-xs">
                    <div>
                      <label className="font-bold text-[#1B315B] block mb-1">Section Headline</label>
                      <input
                        type="text"
                        value={sectionData.whyChoose?.headline || ""}
                        onChange={(e) =>
                          setSectionData({
                            ...sectionData,
                            whyChoose: { ...sectionData.whyChoose, headline: e.target.value },
                          })
                        }
                        className="w-full p-2.5 border rounded bg-[#FAF8F5]"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {(sectionData.whyChoose?.cards || []).map((card: any, cIdx: number) => (
                        <div key={cIdx} className="bg-[#FAF8F5] p-3.5 rounded-lg border border-[#E5E0D8] space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase text-[#C5A059]">Highlight #{cIdx + 1}</span>
                            <button
                              type="button"
                              onClick={() => {
                                const currentCards = sectionData.whyChoose?.cards || [];
                                const newCards = currentCards.filter((_: any, idx: number) => idx !== cIdx);
                                setSectionData({
                                  ...sectionData,
                                  whyChoose: { ...sectionData.whyChoose, cards: newCards },
                                });
                              }}
                              className="px-2 py-0.5 bg-rose-100 text-rose-700 hover:bg-rose-200 rounded text-[10px] font-bold"
                            >
                              Delete
                            </button>
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-[#64748B] block mb-0.5">Card Title</label>
                            <input
                              type="text"
                              value={card.title || ""}
                              onChange={(e) => {
                                const newCards = [...(sectionData.whyChoose?.cards || [])];
                                newCards[cIdx] = { ...newCards[cIdx], title: e.target.value };
                                setSectionData({
                                  ...sectionData,
                                  whyChoose: { ...sectionData.whyChoose, cards: newCards },
                                });
                              }}
                              className="w-full p-2 border rounded bg-white text-xs font-bold"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-[#64748B] block mb-0.5">Description</label>
                            <textarea
                              rows={2}
                              value={card.description || ""}
                              onChange={(e) => {
                                const newCards = [...(sectionData.whyChoose?.cards || [])];
                                newCards[cIdx] = { ...newCards[cIdx], description: e.target.value };
                                setSectionData({
                                  ...sectionData,
                                  whyChoose: { ...sectionData.whyChoose, cards: newCards },
                                });
                              }}
                              className="w-full p-2 border rounded bg-white text-xs"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <h3 className="font-bold text-sm uppercase text-[#C5A059] border-b border-[#E5E0D8] pb-2 pt-4">
                    Contact Page, Header Helpline &amp; Campus Office Hours
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="font-bold text-[#1B315B] block mb-1">Phone</label>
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
                      <label className="font-bold text-[#1B315B] block mb-1">Email</label>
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
                      <label className="font-bold text-[#1B315B] block mb-1">Campus Address</label>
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
                      <label className="font-bold text-[#1B315B] block mb-1">Office Hours</label>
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
                        <span className="text-[#1B315B] font-serif capitalize">
                          {activeSubTab.replace(/([A-Z])/g, " $1").trim()}
                        </span>
                      </h3>
                      <p className="text-[11px] text-[#64748B] mt-0.5">
                        Changes here update live on the target website subpage immediately after saving.
                      </p>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#1B315B] bg-[#FAF8F5] px-3 py-1 rounded-lg border border-[#E5E0D8]">
                      Active Page: [{activeSubTab}]
                    </span>
                  </div>

                  {sectionData[activeSubTab] ? (
                    <div className="space-y-5 text-xs">
                      {/* HEADER BANNER FIELDS GROUP */}
                      <div className="bg-[#FAF8F5] p-4 rounded-xl border border-[#E5E0D8] space-y-3">
                        <h4 className="font-bold text-xs uppercase tracking-wider text-[#1B315B] border-b border-[#E5E0D8] pb-1.5 flex items-center justify-between">
                          <span>1. Page Header & Banner Copy</span>
                          <span className="text-[10px] text-[#C5A059] font-normal">Subpage Top Banner</span>
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {sectionData[activeSubTab].badge !== undefined && (
                            <div>
                              <label className="font-bold text-[#1B315B] block mb-1">Category Badge</label>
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
                              <label className="font-bold text-[#1B315B] block mb-1">Page Title</label>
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
                            <label className="font-bold text-[#1B315B] block mb-1">Page Subtitle / Tagline</label>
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
                        {(activeSubTab === "admissionProcess" || activeSubTab === "process") &&
                          sectionData[activeSubTab]?.inShort !== undefined && (
                            <div>
                              <label className="font-bold text-[#1B315B] block mb-1">
                                "In Short" Summary Card Text (Admission Process)
                              </label>
                              <textarea
                                rows={2}
                                value={sectionData[activeSubTab].inShort || ""}
                                onChange={(e) =>
                                  setSectionData({
                                    ...sectionData,
                                    [activeSubTab]: {
                                      ...sectionData[activeSubTab],
                                      inShort: e.target.value,
                                    },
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
                        <h4 className="font-bold text-xs uppercase tracking-wider text-[#1B315B] border-b border-[#E5E0D8] pb-1.5 flex items-center justify-between">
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
                            const isObjectArray = val.length > 0 && typeof val[0] === "object" && val[0] !== null;

                            if (isObjectArray) {
                              return (
                                <div key={fieldKey} className="space-y-3 bg-[#FAF8F5] p-3.5 rounded-xl border border-[#E5E0D8]">
                                  <div className="flex items-center justify-between">
                                    <label className="font-bold text-xs uppercase tracking-wider text-[#1B315B]">
                                      {fieldLabel} ({val.length} Cards)
                                    </label>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const sampleKeys = Object.keys(val[0] || {});
                                        const newObj: Record<string, string> = {};
                                        sampleKeys.forEach((k) => {
                                          newObj[k] = /image|photo/i.test(k) ? "" : `New ${k}`;
                                        });
                                        const newList = [...val, newObj];
                                        setSectionData({
                                          ...sectionData,
                                          [activeSubTab]: { ...sectionData[activeSubTab], [fieldKey]: newList },
                                        });
                                      }}
                                      className="px-2.5 py-1 bg-[#1B315B] text-[#C5A059] rounded text-[10px] font-bold hover:bg-[#1B315B]/90 transition"
                                    >
                                      + Add Card
                                    </button>
                                  </div>

                                  <div className="space-y-3">
                                    {val.map((itemObj: Record<string, any>, itemIdx: number) => (
                                      <div key={itemIdx} className="bg-white p-3.5 rounded-lg border border-[#E5E0D8] space-y-2.5 shadow-sm">
                                        <div className="flex items-center justify-between pb-1.5 border-b border-[#E5E0D8]">
                                          <span className="text-[10px] font-bold uppercase text-[#C5A059]">
                                            {fieldLabel} #{itemIdx + 1}
                                          </span>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              const newList = val.filter((_: any, idx: number) => idx !== itemIdx);
                                              setSectionData({
                                                ...sectionData,
                                                [activeSubTab]: { ...sectionData[activeSubTab], [fieldKey]: newList },
                                              });
                                            }}
                                            className="px-2 py-0.5 bg-rose-100 text-rose-700 hover:bg-rose-200 rounded text-[10px] font-bold"
                                          >
                                            Delete
                                          </button>
                                        </div>

                                        <div className="space-y-2">
                                          {Object.keys(itemObj).map((subKey) => {
                                            const subVal = itemObj[subKey];
                                            const subLabel = subKey
                                              .replace(/([A-Z])/g, " $1")
                                              .replace(/^./, (str) => str.toUpperCase())
                                              .trim();

                                            const isLong =
                                              typeof subVal === "string" &&
                                              (subVal.length > 50 || subKey.includes("desc") || subKey.includes("topic"));

                                            return (
                                              <div key={subKey}>
                                                <label className="text-[10px] font-bold text-[#64748B] block mb-0.5">
                                                  {subLabel}
                                                </label>
                                                {typeof subVal === "string" && /image|photo/i.test(subKey) ? (
                                                  <div className="flex items-center gap-2">
                                                    {subVal && !subVal.startsWith("New ") ? (
                                                      <img
                                                        src={subVal}
                                                        alt=""
                                                        className="w-10 h-12 object-cover rounded border border-[#E5E0D8] shrink-0 bg-white"
                                                      />
                                                    ) : null}
                                                    <input
                                                      type="text"
                                                      value={subVal.startsWith("data:") ? "(embedded image)" : subVal}
                                                      readOnly={subVal.startsWith("data:")}
                                                      placeholder="/images/photo.jpg"
                                                      onChange={(e) => {
                                                        const newList = [...val];
                                                        newList[itemIdx] = { ...newList[itemIdx], [subKey]: e.target.value };
                                                        setSectionData({
                                                          ...sectionData,
                                                          [activeSubTab]: { ...sectionData[activeSubTab], [fieldKey]: newList },
                                                        });
                                                      }}
                                                      className="flex-1 p-2 border border-[#E5E0D8] rounded bg-[#FAF8F5] text-xs"
                                                    />
                                                    <label className="px-2.5 py-1.5 bg-[#1B315B] text-[#C5A059] rounded text-[10px] font-bold cursor-pointer hover:bg-slate-800 shrink-0 flex items-center gap-1">
                                                      <Upload className="w-3 h-3" /> Upload
                                                      <input
                                                        type="file"
                                                        accept="image/*"
                                                        className="hidden"
                                                        onChange={(e) => {
                                                          const tab = activeSubTab;
                                                          handleFileUpload(e, (url) =>
                                                            setSectionData((prev: any) => {
                                                              const list = [...(prev?.[tab]?.[fieldKey] || [])];
                                                              list[itemIdx] = { ...list[itemIdx], [subKey]: url };
                                                              return { ...prev, [tab]: { ...prev[tab], [fieldKey]: list } };
                                                            })
                                                          );
                                                          e.target.value = "";
                                                        }}
                                                      />
                                                    </label>
                                                  </div>
                                                ) : isLong ? (
                                                  <textarea
                                                    rows={2}
                                                    value={Array.isArray(subVal) ? subVal.join(", ") : (subVal || "")}
                                                    onChange={(e) => {
                                                      const newList = [...val];
                                                      newList[itemIdx] = {
                                                        ...newList[itemIdx],
                                                        [subKey]: Array.isArray(subVal)
                                                          ? e.target.value.split(",").map((s) => s.trim())
                                                          : e.target.value,
                                                      };
                                                      setSectionData({
                                                        ...sectionData,
                                                        [activeSubTab]: { ...sectionData[activeSubTab], [fieldKey]: newList },
                                                      });
                                                    }}
                                                    className="w-full p-2 border border-[#E5E0D8] rounded bg-[#FAF8F5] text-xs leading-relaxed"
                                                  />
                                                ) : (
                                                  <input
                                                    type="text"
                                                    value={Array.isArray(subVal) ? subVal.join(", ") : (subVal || "")}
                                                    onChange={(e) => {
                                                      const newList = [...val];
                                                      newList[itemIdx] = {
                                                        ...newList[itemIdx],
                                                        [subKey]: Array.isArray(subVal)
                                                          ? e.target.value.split(",").map((s) => s.trim())
                                                          : e.target.value,
                                                      };
                                                      setSectionData({
                                                        ...sectionData,
                                                        [activeSubTab]: { ...sectionData[activeSubTab], [fieldKey]: newList },
                                                      });
                                                    }}
                                                    className="w-full p-2 border border-[#E5E0D8] rounded bg-[#FAF8F5] text-xs"
                                                  />
                                                )}
                                              </div>
                                            );
                                          })}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              );
                            }

                            return (
                              <div key={fieldKey} className="space-y-2 bg-[#FAF8F5] p-3 rounded-lg border border-[#E5E0D8]">
                                <div className="flex items-center justify-between">
                                  <label className="font-bold text-[#1B315B]">{fieldLabel} List Items</label>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const newList = [...val, "New List Item"];
                                      setSectionData({
                                        ...sectionData,
                                        [activeSubTab]: { ...sectionData[activeSubTab], [fieldKey]: newList },
                                      });
                                    }}
                                    className="px-2 py-1 bg-[#1B315B] text-[#C5A059] rounded text-[10px] font-bold"
                                  >
                                    + Add Item
                                  </button>
                                </div>
                                <div className="space-y-2">
                                  {val.map((item: any, itemIdx: number) => (
                                    <div key={itemIdx} className="flex items-center gap-2">
                                      <input
                                        type="text"
                                        value={typeof item === "string" ? item : JSON.stringify(item)}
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
                            const isImageField =
                              fieldKey.toLowerCase().includes("image") ||
                              fieldKey.toLowerCase().includes("photo") ||
                              fieldKey.toLowerCase().includes("banner");

                            if (isImageField) {
                              return (
                                <div key={fieldKey} className="bg-[#FAF8F5] p-3 rounded-lg border border-[#E5E0D8] space-y-2">
                                  <label className="font-bold text-[#1B315B] block text-xs">
                                    {fieldLabel}
                                  </label>
                                  <div className="flex items-center gap-3">
                                    {val && (val.startsWith("/") || val.startsWith("http")) ? (
                                      <div className="w-14 h-14 rounded-lg overflow-hidden border border-[#E5E0D8] shrink-0 bg-white relative">
                                        <img src={val} alt="Preview" className="w-full h-full object-cover" />
                                      </div>
                                    ) : null}
                                    <div className="flex-1 space-y-1.5">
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
                                        placeholder="Image path e.g. /images/portrait.png or upload below"
                                        className="w-full p-2 border border-[#E5E0D8] rounded bg-white text-xs"
                                      />
                                      <label className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1B315B] text-[#C5A059] rounded text-[10px] font-bold cursor-pointer hover:bg-[#1B315B]/90 transition">
                                        <Upload className="w-3 h-3" />
                                        <span>Upload New Image</span>
                                        <input
                                          type="file"
                                          accept="image/*"
                                          className="hidden"
                                          onChange={(e) =>
                                            handleFileUpload(e, (url) => {
                                              setSectionData({
                                                ...sectionData,
                                                [activeSubTab]: {
                                                  ...sectionData[activeSubTab],
                                                  [fieldKey]: url,
                                                },
                                              });
                                            })
                                          }
                                        />
                                      </label>
                                    </div>
                                  </div>
                                </div>
                              );
                            }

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
                                <label className="font-bold text-[#1B315B] block mb-1">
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

                          if (typeof val === "object" && val !== null && !Array.isArray(val)) {
                            return (
                              <div key={fieldKey} className="space-y-3 bg-[#FAF8F5] p-3.5 rounded-xl border border-[#E5E0D8]">
                                <label className="font-bold text-xs uppercase tracking-wider text-[#1B315B] block border-b border-[#E5E0D8] pb-1.5">
                                  {fieldLabel}
                                </label>
                                <div className="space-y-2.5">
                                  {Object.keys(val).map((nestedKey) => {
                                    const nestedVal = val[nestedKey];
                                    const nestedLabel = nestedKey
                                      .replace(/([A-Z])/g, " $1")
                                      .replace(/^./, (str) => str.toUpperCase())
                                      .trim();
                                    const isLong =
                                      typeof nestedVal === "string" &&
                                      (nestedVal.length > 50 ||
                                        nestedKey.includes("desc") ||
                                        nestedKey.includes("eligibility") ||
                                        nestedKey.includes("location") ||
                                        nestedKey.includes("items") ||
                                        nestedKey.includes("topics"));

                                    return (
                                      <div key={nestedKey}>
                                        <label className="text-[10px] font-bold text-[#64748B] block mb-0.5">
                                          {nestedLabel}
                                        </label>
                                        {isLong ? (
                                          <textarea
                                            rows={2}
                                            value={Array.isArray(nestedVal) ? nestedVal.join(", ") : nestedVal || ""}
                                            onChange={(e) => {
                                              setSectionData({
                                                ...sectionData,
                                                [activeSubTab]: {
                                                  ...sectionData[activeSubTab],
                                                  [fieldKey]: {
                                                    ...val,
                                                    [nestedKey]: Array.isArray(nestedVal)
                                                      ? e.target.value.split(",").map((s) => s.trim())
                                                      : e.target.value,
                                                  },
                                                },
                                              });
                                            }}
                                            className="w-full p-2 border border-[#E5E0D8] rounded bg-white text-xs leading-relaxed"
                                          />
                                        ) : (
                                          <input
                                            type="text"
                                            value={Array.isArray(nestedVal) ? nestedVal.join(", ") : nestedVal || ""}
                                            onChange={(e) => {
                                              setSectionData({
                                                ...sectionData,
                                                [activeSubTab]: {
                                                  ...sectionData[activeSubTab],
                                                  [fieldKey]: {
                                                    ...val,
                                                    [nestedKey]: Array.isArray(nestedVal)
                                                      ? e.target.value.split(",").map((s) => s.trim())
                                                      : e.target.value,
                                                  },
                                                },
                                              });
                                            }}
                                            className="w-full p-2 border border-[#E5E0D8] rounded bg-white text-xs"
                                          />
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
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
                        <span className="font-bold text-sm text-[#1B315B]">Course #{idx + 1}: {prog.title || "Untitled"}</span>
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

                        <div className="md:col-span-2 space-y-2">
                          <label className="font-bold block text-[#1B315B]">
                            Program Highlights ({prog.programHighlights?.length || 0})
                          </label>
                          {(prog.programHighlights || []).map((hl: string, hlIdx: number) => (
                            <div key={hlIdx} className="flex items-center gap-2">
                              <span className="w-5 h-5 rounded-full bg-[#1B315B] text-[#C5A059] text-[10px] font-bold flex items-center justify-center shrink-0">
                                {hlIdx + 1}
                              </span>
                              <input
                                type="text"
                                value={hl}
                                onChange={(e) => {
                                  const updated = [...sectionData];
                                  const newHl = [...(updated[idx].programHighlights || [])];
                                  newHl[hlIdx] = e.target.value;
                                  updated[idx].programHighlights = newHl;
                                  setSectionData(updated);
                                }}
                                className="flex-1 p-2 border rounded bg-[#FAF8F5] text-xs"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const updated = [...sectionData];
                                  const newHl = (updated[idx].programHighlights || []).filter((_: any, i: number) => i !== hlIdx);
                                  updated[idx].programHighlights = newHl;
                                  setSectionData(updated);
                                }}
                                className="text-rose-500 hover:text-rose-700 p-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const updated = [...sectionData];
                              const newHl = [...(updated[idx].programHighlights || []), "New Program Highlight"];
                              updated[idx].programHighlights = newHl;
                              setSectionData(updated);
                            }}
                            className="text-xs text-[#C5A059] font-bold inline-flex items-center gap-1 hover:underline pt-1"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add Highlight
                          </button>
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
                          className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#E5E0D8] rounded-xl text-xs text-[#1B315B] focus:outline-none focus:border-[#C5A059]"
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
                                <h4 className="font-bold font-serif text-sm sm:text-base text-[#1B315B] group-hover:text-[#C5A059] transition line-clamp-2">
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
                                  className="px-3.5 py-2 bg-[#1B315B] hover:bg-[#1A2544] text-[#C5A059] font-bold rounded-lg text-xs transition flex items-center gap-1.5"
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
                          {/* TOP BAR: BACK TO BLOGS LIST & MODE SWITCHER */}
                          <div className="flex flex-wrap items-center justify-between bg-white p-4 rounded-xl border border-[#E5E0D8] shadow-sm gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingBlogId(null);
                                setBlogEditView("edit");
                              }}
                              className="px-3 py-1.5 bg-[#FAF8F5] hover:bg-[#1B315B] hover:text-[#C5A059] text-[#1B315B] border border-[#E5E0D8] rounded-lg text-xs font-bold transition flex items-center gap-1.5"
                            >
                              <ArrowLeft className="w-4 h-4" /> Back to All Articles List
                            </button>

                            {/* TAB SWITCHER: EDIT MODE vs LIVE PREVIEW */}
                            <div className="flex items-center bg-[#FAF8F5] p-1 rounded-lg border border-[#E5E0D8]">
                              <button
                                type="button"
                                onClick={() => setBlogEditView("edit")}
                                className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-1.5 ${blogEditView === "edit"
                                    ? "bg-[#1B315B] text-[#C5A059] shadow-xs"
                                    : "text-[#1B315B] hover:bg-slate-200"
                                  }`}
                              >
                                <Edit3 className="w-3.5 h-3.5" /> Edit Content
                              </button>
                              <button
                                type="button"
                                onClick={() => setBlogEditView("preview")}
                                className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-1.5 ${blogEditView === "preview"
                                    ? "bg-[#1B315B] text-[#C5A059] shadow-xs"
                                    : "text-[#1B315B] hover:bg-slate-200"
                                  }`}
                              >
                                <Eye className="w-3.5 h-3.5 text-[#C5A059]" /> Live Preview
                              </button>
                            </div>

                            <span className="text-xs font-mono font-bold text-[#C5A059] bg-[#1B315B] px-3 py-1 rounded-lg">
                              Article #{blogIndex + 1} ID: {activeBlog.id}
                            </span>
                          </div>

                          {blogEditView === "preview" ? (
                            /* LIVE ARTICLE PREVIEW MODE */
                            <div className="space-y-4">
                              {/* PREVIEW TOOLBAR & DEVICE SELECTOR */}
                              <div className="flex flex-wrap items-center justify-between bg-[#1B315B] text-white p-3.5 rounded-xl border border-[#C5A059]/40 shadow-sm text-xs gap-3">
                                <div className="flex items-center gap-2">
                                  <Eye className="w-4 h-4 text-[#C5A059] shrink-0" />
                                  <div>
                                    <span className="font-bold text-white block">Real-Time Article Live Preview</span>
                                    <span className="text-[10px] text-slate-300">
                                      This is how visitors will see this blog post on your website.
                                    </span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Device View:</span>
                                  <button
                                    type="button"
                                    onClick={() => setPreviewDevice("desktop")}
                                    className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${previewDevice === "desktop"
                                        ? "bg-[#C5A059] text-[#1B315B]"
                                        : "bg-slate-800 text-slate-300 hover:text-white"
                                      }`}
                                  >
                                    <Monitor className="w-3.5 h-3.5" /> Desktop
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setPreviewDevice("mobile")}
                                    className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${previewDevice === "mobile"
                                        ? "bg-[#C5A059] text-[#1B315B]"
                                        : "bg-slate-800 text-slate-300 hover:text-white"
                                      }`}
                                  >
                                    <Smartphone className="w-3.5 h-3.5" /> Mobile
                                  </button>
                                </div>
                              </div>

                              {/* PREVIEW CARD CONTAINER */}
                              <div
                                className={`mx-auto transition-all duration-300 ${previewDevice === "mobile"
                                    ? "max-w-sm border-4 border-slate-800 rounded-3xl p-3 bg-slate-900 shadow-2xl"
                                    : "max-w-4xl"
                                  }`}
                              >
                                <div className="bg-[#FAF8F5] text-[#1B315B] rounded-2xl overflow-hidden border border-[#E5E0D8] p-4 sm:p-8 space-y-6 shadow-sm">
                                  {/* PREVIEW HEADER / BREADCRUMB */}
                                  <nav className="flex items-center gap-2 text-xs text-[#64748B] flex-wrap pb-3 border-b border-[#E5E0D8]">
                                    <span className="inline-flex items-center gap-1 text-[#1B315B] font-medium">
                                      <Home className="w-3.5 h-3.5 text-[#C5A059]" /> Home
                                    </span>
                                    <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                                    <span className="text-[#1B315B] font-medium">Blogs</span>
                                    <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                                    <span className="text-[#C5A059] font-semibold truncate max-w-[200px]">
                                      {activeBlog.title || "Untitled Article"}
                                    </span>
                                  </nav>

                                  {/* ARTICLE HEADER */}
                                  <header className="space-y-3">
                                    <span className="text-[10px] font-bold text-[#C5A059] bg-[#FFFDF5] px-3 py-1 rounded-full border border-[#C5A059]/40 uppercase tracking-widest inline-block">
                                      {activeBlog.category || "LAW ADMISSIONS"}
                                    </span>
                                    <h1 className="text-2xl sm:text-4xl font-bold font-serif text-[#1B315B] leading-tight">
                                      {activeBlog.title || "Article Title"}
                                    </h1>
                                    {activeBlog.excerpt && (
                                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                                        {activeBlog.excerpt}
                                      </p>
                                    )}

                                    <div className="flex items-center gap-3 text-xs text-[#64748B] pt-2 border-t border-[#E5E0D8] flex-wrap">
                                      <span className="flex items-center gap-1.5 text-[#1B315B] font-semibold">
                                        <Calendar className="w-3.5 h-3.5 text-[#C5A059]" /> Date: {activeBlog.date || new Date().toISOString().split("T")[0]}
                                      </span>
                                      <span>•</span>
                                      <span className="flex items-center gap-1.5 text-[#64748B]">
                                        <Clock className="w-3.5 h-3.5 text-[#C5A059]" /> {activeBlog.readTime || "~5 min read"}
                                      </span>
                                    </div>
                                  </header>

                                  {/* HERO IMAGE */}
                                  {activeBlog.image && (
                                    <div className="relative h-48 sm:h-72 w-full rounded-xl overflow-hidden border border-[#E5E0D8]">
                                      <img
                                        src={activeBlog.image}
                                        alt={activeBlog.title || "Hero Image"}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                  )}

                                  {/* CONTENT BLOCKS RENDERER */}
                                  <div className="space-y-6 pt-2 bg-white p-4 sm:p-6 rounded-xl border border-[#E5E0D8]">
                                    {blocks.map((block: any, idx: number) => {
                                      if (block.type === "heading") {
                                        const level = block.level || "h2";
                                        if (level === "h1") {
                                          return (
                                            <h1 key={idx} className="text-xl sm:text-2xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-2 pt-2">
                                              {block.text}
                                            </h1>
                                          );
                                        }
                                        if (level === "h3") {
                                          return (
                                            <h3 key={idx} className="text-sm sm:text-base font-bold font-serif text-[#1B315B] pt-1">
                                              {block.text}
                                            </h3>
                                          );
                                        }
                                        return (
                                          <h2 key={idx} className="text-lg sm:text-xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-2 pt-2">
                                            {block.text}
                                          </h2>
                                        );
                                      }

                                      if (block.type === "paragraph") {
                                        return (
                                          <div key={idx} className="text-xs sm:text-sm text-[#1B315B] leading-relaxed whitespace-pre-line font-sans">
                                            {block.text}
                                          </div>
                                        );
                                      }

                                      if (block.type === "quickAnswer") {
                                        return (
                                          <div key={idx} className="bg-[#FFFDF5] border-l-4 border-[#C5A059] p-4 sm:p-5 rounded-r-xl border-y border-r border-[#E5E0D8] space-y-2">
                                            <div className="flex items-center gap-2 text-[#C5A059] font-bold text-xs uppercase tracking-wider">
                                              <Zap className="w-4 h-4 fill-[#C5A059]" /> Quick Answer / Key Summary
                                            </div>
                                            <p className="text-xs sm:text-sm text-[#1B315B] leading-relaxed font-medium">
                                              {block.text}
                                            </p>
                                          </div>
                                        );
                                      }

                                      if (block.type === "table") {
                                        const headers = block.headers || [];
                                        const rows = block.rows || [];
                                        return (
                                          <div key={idx} className="space-y-2 pt-2">
                                            {block.title && (
                                              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold font-serif text-[#1B315B]">
                                                <Table className="w-4 h-4 text-[#C5A059]" /> {block.title}
                                              </div>
                                            )}
                                            <div className="overflow-x-auto border border-[#E5E0D8] rounded-xl">
                                              <table className="w-full text-left text-xs border-collapse">
                                                {headers.length > 0 && (
                                                  <thead>
                                                    <tr className="bg-[#1B315B] text-white">
                                                      {headers.map((h: string, hIdx: number) => (
                                                        <th key={hIdx} className="p-2.5 font-bold uppercase tracking-wider border-r border-slate-700 last:border-0">
                                                          {h}
                                                        </th>
                                                      ))}
                                                    </tr>
                                                  </thead>
                                                )}
                                                <tbody className="divide-y divide-[#E5E0D8]">
                                                  {rows.map((row: string[], rIdx: number) => (
                                                    <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-[#FAF8F5]"}>
                                                      {row.map((cell: string, cIdx: number) => (
                                                        <td key={cIdx} className={`p-2.5 ${cIdx === 0 ? "font-bold text-[#1B315B]" : "text-[#475569]"}`}>
                                                          {cell}
                                                        </td>
                                                      ))}
                                                    </tr>
                                                  ))}
                                                </tbody>
                                              </table>
                                            </div>
                                          </div>
                                        );
                                      }

                                      if (block.type === "image") {
                                        return (
                                          <div key={idx} className="space-y-2 py-2">
                                            <div className="relative h-48 sm:h-64 w-full rounded-xl overflow-hidden border border-[#E5E0D8]">
                                              <img src={block.src} alt={block.alt || "Article Image"} className="w-full h-full object-cover" />
                                            </div>
                                            {block.caption && (
                                              <p className="text-center text-[11px] text-[#64748B] italic">{block.caption}</p>
                                            )}
                                          </div>
                                        );
                                      }

                                      if (block.type === "callout") {
                                        return (
                                          <div key={idx} className="bg-[#FAF8F5] p-4 rounded-xl border border-[#E5E0D8] space-y-1.5">
                                            {block.title && (
                                              <div className="flex items-center gap-2 text-xs font-bold text-[#1B315B]">
                                                <Info className="w-4 h-4 text-[#C5A059]" /> {block.title}
                                              </div>
                                            )}
                                            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{block.text}</p>
                                          </div>
                                        );
                                      }

                                      return null;
                                    })}
                                  </div>

                                  {/* BOTTOM FOOTER LINE */}
                                  <div className="pt-5 border-t border-[#E5E0D8] flex flex-col-reverse sm:flex-row justify-between items-center gap-4 text-xs text-[#64748B]">
                                    <span className="font-semibold text-[#1B315B] bg-[#FFFDF5] px-3.5 py-2 rounded-lg border border-[#C5A059]/40 flex items-center gap-1.5 self-start sm:self-auto">
                                      <UserCheck className="w-4 h-4 text-[#C5A059]" /> Published by: <strong className="text-[#1B315B]">{activeBlog.author || "Admissions Office"}</strong>
                                    </span>
                                    <span className="px-4 py-2 bg-[#FAF8F5] text-[#1B315B] font-bold rounded-lg border border-[#E5E0D8] text-xs">
                                      ← Return to All Blogs
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : (
                            /* EDIT CONTENT FORM */
                            <div className="space-y-6">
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
                                    <label className="font-bold text-[#1B315B] block mb-1">Article Title (H1)</label>
                                    <input
                                      type="text"
                                      value={activeBlog.title || ""}
                                      onChange={(e) => updateBlogField("title", e.target.value)}
                                      className="w-full p-2.5 border-2 border-[#C5A059]/50 rounded-lg font-bold text-sm bg-white"
                                    />
                                  </div>

                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                      <label className="font-bold text-[#1B315B] block mb-1">Permalink / Slug</label>
                                      <input
                                        type="text"
                                        value={activeBlog.slug || activeBlog.id || ""}
                                        onChange={(e) => updateBlogField("slug", e.target.value)}
                                        className="w-full p-2.5 border border-[#E5E0D8] rounded-lg font-mono bg-[#FAF8F5]"
                                      />
                                    </div>
                                    <div>
                                      <label className="font-bold text-[#1B315B] block mb-1">Category Badge</label>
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
                                      <label className="font-bold text-[#1B315B] block mb-1">Featured Hero Image URL</label>
                                      <div className="flex gap-2">
                                        <input
                                          type="text"
                                          value={activeBlog.image || ""}
                                          onChange={(e) => updateBlogField("image", e.target.value)}
                                          className="flex-1 p-2 border border-[#E5E0D8] rounded-lg bg-[#FAF8F5]"
                                        />
                                        <label className="px-3 py-2 bg-[#1B315B] text-[#C5A059] rounded-lg text-xs font-bold cursor-pointer hover:bg-slate-800 transition shrink-0 flex items-center gap-1">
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
                                      <label className="font-bold text-[#1B315B] block mb-1">Estimated Read Time</label>
                                      <input
                                        type="text"
                                        value={activeBlog.readTime || "~10 min read"}
                                        onChange={(e) => updateBlogField("readTime", e.target.value)}
                                        className="w-full p-2 border border-[#E5E0D8] rounded-lg bg-[#FAF8F5]"
                                      />
                                    </div>
                                  </div>
                                  <div>
                                    <label className="font-bold text-[#1B315B] block mb-1">Short Excerpt / Card Summary</label>
                                    <textarea
                                      rows={2}
                                      value={activeBlog.excerpt || ""}
                                      onChange={(e) => updateBlogField("excerpt", e.target.value)}
                                      className="w-full p-2 border border-[#E5E0D8] rounded-lg bg-[#FAF8F5]"
                                    />
                                  </div>
                                </div>
                              </div>

                              {/* SECTION 2: INTERACTIVE BLOCK BUILDER */}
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
                                  <span className="text-xs font-mono font-bold text-[#1B315B] bg-[#FAF8F5] px-2.5 py-1 rounded border border-[#E5E0D8] shrink-0">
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
                                            <span className="w-5 h-5 rounded-full bg-[#1B315B] text-[#C5A059] font-bold text-[10px] flex items-center justify-center font-mono">
                                              {blkIdx + 1}
                                            </span>
                                            <span className="font-bold text-[#1B315B] uppercase tracking-wider flex items-center gap-1.5">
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
                                            <label className="font-bold text-[#1B315B] text-[11px]">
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
                                              <label className="font-bold text-[#1B315B] block mb-1">Heading Type</label>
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
                                              <label className="font-bold text-[#1B315B] block mb-1">Heading Text</label>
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
                                            <label className="font-bold text-[#1B315B] block mb-1 text-[11px]">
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
                                              <label className="font-bold text-[#1B315B] block mb-1">Table Title / Headline</label>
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
                                                <label className="font-bold text-[#1B315B]">Table Columns (Headers)</label>
                                                <button
                                                  type="button"
                                                  onClick={() => {
                                                    const updated = [...blocks];
                                                    const headers = [...(updated[blkIdx].headers || []), "New Column"];
                                                    updated[blkIdx].headers = headers;
                                                    updateBlocks(updated);
                                                  }}
                                                  className="px-2 py-0.5 bg-[#1B315B] text-[#C5A059] rounded text-[10px] font-bold"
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
                                                      className="p-1 text-xs border rounded bg-white w-32 font-bold text-[#1B315B]"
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
                                                <label className="font-bold text-[#1B315B]">Table Data Rows (Grid)</label>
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
                                                  className="px-2 py-0.5 bg-[#1B315B] text-[#C5A059] rounded text-[10px] font-bold"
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
                                              <label className="font-bold text-[#1B315B] block mb-1">Image URL</label>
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
                                                <label className="px-3 py-1.5 bg-[#1B315B] text-[#C5A059] rounded text-xs font-bold cursor-pointer hover:bg-slate-800 shrink-0 flex items-center gap-1">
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
                                              <label className="font-bold text-[#1B315B] block mb-1">Caption</label>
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
                                              <label className="font-bold text-[#1B315B] block mb-1">Alt Text</label>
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
                                              <label className="font-bold text-[#1B315B] block mb-1">Callout Title</label>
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
                                              <label className="font-bold text-[#1B315B] block mb-1">Callout Text</label>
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
                                  <label className="font-bold text-xs uppercase tracking-wider text-[#1B315B] block">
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
                          )}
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
                        <span className="font-bold text-sm text-[#1B315B]">News #{idx + 1}</span>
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
                    <div>
                      <h3 className="font-bold text-sm uppercase text-[#C5A059]">Events</h3>
                      <p className="text-[10px] text-[#64748B]">
                        Shown in this order on the website (newest first). The top 3 appear on the homepage.
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        setSectionData([
                          {
                            id: `event-${Date.now()}`,
                            day: "",
                            month: "",
                            date: "",
                            time: "",
                            category: "Seminar",
                            status: "Upcoming",
                            title: "New Event",
                            subtitle: "",
                            description: "",
                            location: "Annai College of Law, Kumbakonam",
                            speakers: [],
                            highlights: [],
                            images: [],
                          },
                          ...sectionData,
                        ])
                      }
                      className="gold-btn px-4 py-2 rounded text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" /> Add Event
                    </button>
                  </div>

                  {sectionData.map((ev, idx) => (
                    <div key={ev.id || idx} className="bg-white p-6 rounded-xl border border-[#E5E0D8] space-y-4">
                      <div className="flex justify-between items-center border-b pb-2 gap-2">
                        <span className="font-bold text-sm text-[#1B315B] truncate">
                          Event #{idx + 1}
                          {ev.title ? <span className="font-normal text-[#64748B]"> · {ev.title}</span> : null}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            title="Move up"
                            disabled={idx === 0}
                            onClick={() => moveEvent(idx, -1)}
                            className="p-1 rounded border bg-white disabled:opacity-30"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            title="Move down"
                            disabled={idx === sectionData.length - 1}
                            onClick={() => moveEvent(idx, 1)}
                            className="p-1 rounded border bg-white disabled:opacity-30"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (!window.confirm(`Delete "${ev.title || "this event"}"?`)) return;
                              setSectionData(sectionData.filter((_: any, i: number) => i !== idx));
                            }}
                            className="ml-2 text-rose-600 text-xs font-bold inline-flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Delete
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                        <div className="md:col-span-2">
                          <label className="font-bold block mb-1">Title</label>
                          <input
                            type="text"
                            value={ev.title || ""}
                            onChange={(e) => updateEventField(idx, "title", e.target.value)}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div>
                          <label className="font-bold block mb-1">Status</label>
                          <select
                            value={ev.status || ""}
                            onChange={(e) => updateEventField(idx, "status", e.target.value)}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          >
                            <option value="">(none)</option>
                            <option value="Upcoming">Upcoming</option>
                            <option value="Ongoing">Ongoing</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </div>
                        <div className="md:col-span-2">
                          <label className="font-bold block mb-1">Subtitle</label>
                          <input
                            type="text"
                            value={ev.subtitle || ""}
                            placeholder="e.g. Constitutional law quiz and seminar"
                            onChange={(e) => updateEventField(idx, "subtitle", e.target.value)}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div>
                          <label className="font-bold block mb-1">Category</label>
                          <input
                            type="text"
                            value={ev.category || ""}
                            placeholder="e.g. Guest Seminar"
                            onChange={(e) => updateEventField(idx, "category", e.target.value)}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div>
                          <label className="font-bold block mb-1">Badge Day (e.g. 26 or 09–10)</label>
                          <input
                            type="text"
                            value={ev.day || ""}
                            onChange={(e) => updateEventField(idx, "day", e.target.value)}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div>
                          <label className="font-bold block mb-1">Badge Month (e.g. Nov)</label>
                          <input
                            type="text"
                            value={ev.month || ""}
                            onChange={(e) => updateEventField(idx, "month", e.target.value)}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div>
                          <label className="font-bold block mb-1">Full Date</label>
                          <input
                            type="text"
                            value={ev.date || ""}
                            placeholder="e.g. 26 November 2026"
                            onChange={(e) => updateEventField(idx, "date", e.target.value)}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div>
                          <label className="font-bold block mb-1">Time</label>
                          <input
                            type="text"
                            value={ev.time || ""}
                            placeholder="e.g. 10:00 AM"
                            onChange={(e) => updateEventField(idx, "time", e.target.value)}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="font-bold block mb-1">Venue</label>
                          <input
                            type="text"
                            value={ev.location || ""}
                            placeholder="e.g. Seminar Hall, Annai College of Law"
                            onChange={(e) => updateEventField(idx, "location", e.target.value)}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div className="md:col-span-3">
                          <label className="font-bold block mb-1">Description</label>
                          <textarea
                            rows={3}
                            value={ev.description || ""}
                            onChange={(e) => updateEventField(idx, "description", e.target.value)}
                            className="w-full p-2 border rounded bg-[#FAF8F5]"
                          />
                        </div>
                        <div className="md:col-span-3">
                          <label className="font-bold block mb-1">Page address (ID)</label>
                          <input
                            type="text"
                            value={ev.id || ""}
                            onChange={(e) =>
                              updateEventField(idx, "id", e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-"))
                            }
                            className="w-full p-2 border rounded bg-[#FAF8F5] font-mono text-[11px]"
                          />
                          <p className="text-[10px] text-[#64748B] mt-1">
                            Details page: /events/{ev.id || "…"} · Changing this breaks links already shared.
                          </p>
                        </div>
                      </div>

                      {/* Speakers */}
                      <div className="space-y-2 border-t pt-4 text-xs">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-[#1B315B] flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-[#C5A059]" /> Speakers & Guests (
                            {Array.isArray(ev.speakers) ? ev.speakers.length : 0})
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateEventList<{ name: string; role?: string }>(idx, "speakers", (s) => [...s, { name: "", role: "" }])
                            }
                            className="text-[#1B315B] font-bold inline-flex items-center gap-1 hover:text-[#C5A059]"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add Speaker
                          </button>
                        </div>
                        {(Array.isArray(ev.speakers) ? ev.speakers : []).map(
                          (sp: { name: string; role?: string }, spIdx: number) => (
                            <div key={spIdx} className="flex flex-col sm:flex-row gap-2">
                              <input
                                type="text"
                                value={sp.name || ""}
                                placeholder="Name, e.g. Ms. Aiswarya Santhosh, LL.M., NET"
                                onChange={(e) =>
                                  updateEventList<{ name: string; role?: string }>(idx, "speakers", (s) => {
                                    s[spIdx] = { ...s[spIdx], name: e.target.value };
                                    return s;
                                  })
                                }
                                className="flex-1 p-2 border rounded bg-[#FAF8F5]"
                              />
                              <input
                                type="text"
                                value={sp.role || ""}
                                placeholder="Role, e.g. Assistant Professor"
                                onChange={(e) =>
                                  updateEventList<{ name: string; role?: string }>(idx, "speakers", (s) => {
                                    s[spIdx] = { ...s[spIdx], role: e.target.value };
                                    return s;
                                  })
                                }
                                className="flex-1 p-2 border rounded bg-[#FAF8F5]"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  updateEventList(idx, "speakers", (s) => s.filter((_, i) => i !== spIdx))
                                }
                                className="text-rose-600 px-2"
                                title="Remove speaker"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )
                        )}
                      </div>

                      {/* Highlights */}
                      <div className="space-y-2 border-t pt-4 text-xs">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-[#1B315B] flex items-center gap-1">
                            <Zap className="w-3.5 h-3.5 text-[#C5A059]" /> Programme Highlights (
                            {Array.isArray(ev.highlights) ? ev.highlights.length : 0})
                          </span>
                          <button
                            type="button"
                            onClick={() => updateEventList<string>(idx, "highlights", (h) => [...h, ""])}
                            className="text-[#1B315B] font-bold inline-flex items-center gap-1 hover:text-[#C5A059]"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add Highlight
                          </button>
                        </div>
                        {(Array.isArray(ev.highlights) ? ev.highlights : []).map((hl: string, hlIdx: number) => (
                          <div key={hlIdx} className="flex gap-2">
                            <textarea
                              rows={2}
                              value={hl || ""}
                              placeholder="One bullet point shown on the details page"
                              onChange={(e) =>
                                updateEventList<string>(idx, "highlights", (h) => {
                                  h[hlIdx] = e.target.value;
                                  return h;
                                })
                              }
                              className="flex-1 p-2 border rounded bg-[#FAF8F5]"
                            />
                            <button
                              type="button"
                              onClick={() => updateEventList(idx, "highlights", (h) => h.filter((_, i) => i !== hlIdx))}
                              className="text-rose-600 px-2"
                              title="Remove highlight"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                      {/* Event photos */}
                      <div className="space-y-3 border-t pt-4">
                        <div className="flex flex-wrap justify-between items-center gap-2">
                          <div>
                            <span className="font-bold text-xs text-[#1B315B] flex items-center gap-1">
                              <ImageIcon className="w-3.5 h-3.5 text-[#C5A059]" /> Photos (
                              {Array.isArray(ev.images) ? ev.images.length : 0})
                            </span>
                            <p className="text-[10px] text-[#64748B]">The first photo is the cover on the events page.</p>
                          </div>
                          <label
                            className={`px-3 py-1.5 bg-[#1B315B] text-[#C5A059] rounded text-xs font-bold flex items-center gap-1 ${
                              uploadingEventIdx === idx ? "opacity-60 cursor-wait" : "cursor-pointer hover:bg-slate-800"
                            }`}
                          >
                            <Upload className="w-3.5 h-3.5" />
                            {uploadingEventIdx === idx ? "Uploading..." : "Upload Photos"}
                            <input
                              type="file"
                              accept="image/*"
                              multiple
                              className="hidden"
                              disabled={uploadingEventIdx !== null}
                              onChange={(e) => uploadEventImages(e, idx)}
                            />
                          </label>
                        </div>

                        {Array.isArray(ev.images) && ev.images.length > 0 ? (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {ev.images.map((img: { src: string; caption?: string }, imgIdx: number) => (
                              <div key={imgIdx} className="flex gap-3 p-2 border border-[#E5E0D8] rounded-lg bg-[#FAF8F5]">
                                <div className="relative w-24 h-20 shrink-0 rounded overflow-hidden bg-white border">
                                  {img.src ? (
                                    <img src={img.src} alt={img.caption || ""} className="w-full h-full object-cover" />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center text-[#C5A059]/50">
                                      <ImageIcon className="w-6 h-6" />
                                    </div>
                                  )}
                                  {imgIdx === 0 && (
                                    <span className="absolute top-1 left-1 text-[9px] font-bold bg-[#C5A059] text-white px-1.5 rounded">
                                      COVER
                                    </span>
                                  )}
                                </div>
                                <div className="flex-1 min-w-0 space-y-1.5 text-xs">
                                  <input
                                    type="text"
                                    value={img.caption || ""}
                                    placeholder="Caption"
                                    onChange={(e) =>
                                      updateEventImages(idx, (imgs) => {
                                        imgs[imgIdx] = { ...imgs[imgIdx], caption: e.target.value };
                                        return imgs;
                                      })
                                    }
                                    className="w-full p-1.5 border rounded bg-white"
                                  />
                                  <input
                                    type="text"
                                    value={img.src.startsWith("data:") ? "(embedded image)" : img.src}
                                    readOnly={img.src.startsWith("data:")}
                                    placeholder="/images/events/photo.jpg"
                                    onChange={(e) =>
                                      updateEventImages(idx, (imgs) => {
                                        imgs[imgIdx] = { ...imgs[imgIdx], src: e.target.value };
                                        return imgs;
                                      })
                                    }
                                    className="w-full p-1.5 border rounded bg-white text-[10px] text-[#64748B]"
                                  />
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      title="Move up"
                                      disabled={imgIdx === 0}
                                      onClick={() =>
                                        updateEventImages(idx, (imgs) => {
                                          [imgs[imgIdx - 1], imgs[imgIdx]] = [imgs[imgIdx], imgs[imgIdx - 1]];
                                          return imgs;
                                        })
                                      }
                                      className="p-1 rounded border bg-white disabled:opacity-30"
                                    >
                                      <ArrowUp className="w-3 h-3" />
                                    </button>
                                    <button
                                      type="button"
                                      title="Move down"
                                      disabled={imgIdx === ev.images.length - 1}
                                      onClick={() =>
                                        updateEventImages(idx, (imgs) => {
                                          [imgs[imgIdx + 1], imgs[imgIdx]] = [imgs[imgIdx], imgs[imgIdx + 1]];
                                          return imgs;
                                        })
                                      }
                                      className="p-1 rounded border bg-white disabled:opacity-30"
                                    >
                                      <ArrowDown className="w-3 h-3" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => updateEventImages(idx, (imgs) => imgs.filter((_, i) => i !== imgIdx))}
                                      className="ml-auto text-rose-600 text-[11px] font-bold inline-flex items-center gap-1"
                                    >
                                      <Trash2 className="w-3 h-3" /> Remove
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-[11px] text-[#64748B] italic">No photos yet. Upload one or more images.</p>
                        )}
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
                            image: "/images/campus_advocates_lawn.jpg",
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
                        <span className="font-bold text-sm text-[#1B315B]">Gallery Item #{idx + 1}</span>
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
                          <span className="font-bold text-sm text-[#1B315B]">Question #{idx + 1}</span>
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
          <div className="bg-[#1B315B] p-4 px-6 border-t border-slate-800 flex justify-between items-center">
            <button
              onClick={() => {
                setSelectedSection(null);
                setActiveSubTab(null);
              }}
              className="px-4 py-2 rounded border border-slate-700 text-slate-300 hover:text-white text-xs font-bold uppercase"
            >
              ← Back to Section Dashboard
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
        )}
      </div>
    </div>
  );
}
