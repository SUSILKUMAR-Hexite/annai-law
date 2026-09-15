"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import {
  Home,
  ChevronRight,
  Clock,
  Calendar,
  Zap,
  List,
  Table as TableIcon,
  Info,
  UserCheck,
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";

export default function SingleBlogPage() {
  const params = useParams();
  const blogId = params?.id as string;

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [blog, setBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/cms?section=blogs&t=${Date.now()}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          const found = data.data.find((b: any) => b.id === blogId || b.slug === blogId);
          setBlog(found || null);
        } else {
          setBlog(null);
        }
      })
      .catch(() => {
        setBlog(null);
      })
      .finally(() => setLoading(false));
  }, [blogId]);

  useEffect(() => {
    if (blog) {
      document.title = blog.metaTitle || `${blog.title} | Annai College of Law`;
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement("meta");
        metaDesc.setAttribute("name", "description");
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute("content", blog.metaDescription || blog.excerpt || "");

      if (blog.metaKeywords) {
        let metaKeys = document.querySelector('meta[name="keywords"]');
        if (!metaKeys) {
          metaKeys = document.createElement("meta");
          metaKeys.setAttribute("name", "keywords");
          document.head.appendChild(metaKeys);
        }
        metaKeys.setAttribute("content", blog.metaKeywords);
      }
    }
  }, [blog]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex flex-col justify-center items-center font-sans text-[#64748B]">
        <div className="w-8 h-8 border-4 border-[#C5A059] border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-xs font-bold uppercase tracking-wider">Loading Article...</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] text-[#1B315B] flex flex-col font-sans">
        <Header
          onOpenApplyModal={() => setIsApplyModalOpen(true)}
          onOpenSearchModal={() => setIsSearchModalOpen(true)}
        />
        <div className="py-24 text-center space-y-4 max-w-md mx-auto px-4">
          <h1 className="text-2xl font-bold font-serif text-[#1B315B]">Article Not Found</h1>
          <p className="text-xs text-[#64748B]">The requested blog guide could not be located.</p>
          <Link
            href="/blog"
            className="gold-btn px-6 py-2.5 rounded font-bold text-xs uppercase inline-block shadow"
          >
            ← Return to All Blogs
          </Link>
        </div>
        <Footer onOpenApplyModal={() => setIsApplyModalOpen(true)} />
      </div>
    );
  }

  const hasBlocks = blog.blocks && Array.isArray(blog.blocks) && blog.blocks.length > 0;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blog.title,
    "description": blog.metaDescription || blog.excerpt || "",
    "image": blog.image ? [blog.image] : ["https://annaicollegeoflaw.com/images/logo.png"],
    "datePublished": blog.date || "2026-01-01",
    "dateModified": blog.lastUpdated || blog.date || "2026-05-01",
    "author": {
      "@type": "Person",
      "name": blog.author || "Admissions Office"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Annai College of Law",
      "logo": {
        "@type": "ImageObject",
        "url": "https://annaicollegeoflaw.com/images/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://annaicollegeoflaw.com/blog/${blog.slug || blog.id || blogId}`
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1B315B] flex flex-col font-sans">
      <JsonLd data={articleSchema} />
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      {/* SINGLE UNIFIED PAGE CONTAINER */}
      <main className="flex-grow py-8 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* MAIN ARTICLE WRAPPER */}
          <article className="bg-white rounded-2xl border border-[#E5E0D8] p-6 sm:p-12 shadow-sm space-y-8">

            {/* BREADCRUMB BAR */}
            <nav className="flex items-center gap-2 text-xs text-[#64748B] flex-wrap pb-4 border-b border-[#E5E0D8]">
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-[#1B315B] hover:text-[#C5A059] transition font-medium"
              >
                <Home className="w-3.5 h-3.5 text-[#C5A059]" /> Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
              <Link href="/blog" className="text-[#1B315B] hover:text-[#C5A059] transition font-medium">
                Blogs
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
              <span className="text-[#C5A059] font-semibold line-clamp-1 max-w-xs sm:max-w-md">
                {blog.title}
              </span>
            </nav>

            {/* HEADER SECTION */}
            <header className="space-y-4">
              <span className="text-[10px] font-bold text-[#C5A059] bg-[#FFFDF5] px-3 py-1 rounded-full border border-[#C5A059]/40 uppercase tracking-widest inline-block">
                {blog.category || "LAW ADMISSIONS & DEGREES"}
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold font-serif text-[#1B315B] leading-tight tracking-tight">
                {blog.title}
              </h1>
              {blog.excerpt && (
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {blog.excerpt}
                </p>
              )}

              {/* META INFO LINE (GUIDE FOCUS DETAILS ONLY) */}
              <div className="flex items-center gap-3 text-xs text-[#64748B] pt-3 border-t border-[#E5E0D8] flex-wrap">
                <span className="flex items-center gap-1.5 text-[#1B315B] font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-[#C5A059]" /> Last updated: {blog.lastUpdated || blog.date || "May 2026"}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5 text-[#64748B]">
                  <Clock className="w-3.5 h-3.5 text-[#C5A059]" /> {blog.readTime || "~18 min read"}
                </span>
              </div>
            </header>

            {/* FEATURED HERO IMAGE */}
            {blog.image && (
              <div className="relative h-72 sm:h-[420px] w-full rounded-xl overflow-hidden border border-[#E5E0D8]">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* TABLE OF CONTENTS (IF PRESENT) */}
            {blog.tableOfContents && Array.isArray(blog.tableOfContents) && blog.tableOfContents.length > 0 && (
              <div id="table-of-contents" className="bg-[#FAF8F5] p-6 rounded-xl border border-[#E5E0D8] space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold font-serif text-[#1B315B]">
                  <List className="w-4 h-4 text-[#C5A059]" /> In This Guide
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {blog.tableOfContents.map((tocItem: any, idx: number) => (
                    <a
                      key={idx}
                      href={`#${tocItem.id}`}
                      className="p-2.5 rounded-lg bg-white hover:bg-[#1B315B] hover:text-[#C5A059] text-[#1B315B] font-semibold border border-[#E5E0D8] transition flex items-center justify-between group"
                    >
                      <span>{tocItem.title}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#C5A059]" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* RENDER CONTENT BLOCKS IN USER-SPECIFIED ORDER */}
            {hasBlocks ? (
              <div className="space-y-8 pt-2">
                {blog.blocks.map((block: any, idx: number) => {
                  if (block.type === "heading") {
                    const level = block.level || "h2";
                    if (level === "h1") {
                      return (
                        <h1 key={idx} className="text-2xl sm:text-3xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-2 pt-2">
                          {block.text}
                        </h1>
                      );
                    }
                    if (level === "h3") {
                      return (
                        <h3 key={idx} className="text-base sm:text-lg font-bold font-serif text-[#1B315B] pt-1">
                          {block.text}
                        </h3>
                      );
                    }
                    return (
                      <h2 key={idx} className="text-xl sm:text-2xl font-bold font-serif text-[#1B315B] border-b border-[#E5E0D8] pb-2 pt-2">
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
                      <div key={idx} className="bg-[#FFFDF5] border-l-4 border-[#C5A059] p-6 rounded-r-xl border-y border-r border-[#E5E0D8] space-y-2">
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
                      <div key={idx} className="space-y-3 pt-2">
                        {block.title && (
                          <div className="flex items-center gap-2 text-sm font-bold font-serif text-[#1B315B]">
                            <TableIcon className="w-4 h-4 text-[#C5A059]" /> {block.title}
                          </div>
                        )}
                        <div className="overflow-x-auto border border-[#E5E0D8] rounded-xl">
                          <table className="w-full text-left text-xs border-collapse">
                            {headers.length > 0 && (
                              <thead>
                                <tr className="bg-[#1B315B] text-white">
                                  {headers.map((h: string, hIdx: number) => (
                                    <th key={hIdx} className="p-3.5 font-bold uppercase tracking-wider border-r border-slate-700 last:border-0">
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
                                    <td key={cIdx} className={`p-3.5 ${cIdx === 0 ? "font-bold text-[#1B315B]" : "text-[#475569]"}`}>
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
                        <div className="relative h-64 sm:h-96 w-full rounded-xl overflow-hidden border border-[#E5E0D8]">
                          <Image src={block.src} alt={block.alt || "Article Image"} fill className="object-cover" />
                        </div>
                        {block.caption && (
                          <p className="text-center text-[11px] text-[#64748B] italic">{block.caption}</p>
                        )}
                      </div>
                    );
                  }

                  if (block.type === "callout") {
                    return (
                      <div key={idx} className="bg-[#FAF8F5] p-5 rounded-xl border border-[#E5E0D8] space-y-2">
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
            ) : (
              /* FALLBACK FOR TRADITIONAL BLOG OBJECTS */
              <div className="space-y-8 pt-2">
                {blog.quickAnswer && (
                  <div id="quick-answer" className="bg-[#FFFDF5] border-l-4 border-[#C5A059] p-6 rounded-r-xl border-y border-r border-[#E5E0D8] space-y-2">
                    <div className="flex items-center gap-2 text-[#C5A059] font-bold text-xs uppercase tracking-wider">
                      <Zap className="w-4 h-4 fill-[#C5A059]" /> Quick Answer / Key Summary
                    </div>
                    <p className="text-xs sm:text-sm text-[#1B315B] leading-relaxed font-medium">
                      {blog.quickAnswer}
                    </p>
                  </div>
                )}

                {blog.content && (
                  <div id="overview" className="text-xs sm:text-sm text-[#1B315B] leading-relaxed whitespace-pre-line font-sans space-y-4 pt-2">
                    {blog.content}
                  </div>
                )}

                {blog.tableData && blog.tableData.headers && (
                  <div id="comparison-table" className="space-y-3 pt-4">
                    <div className="flex items-center gap-2 text-sm font-bold font-serif text-[#1B315B]">
                      <TableIcon className="w-4 h-4 text-[#C5A059]" /> Detailed Comparison
                    </div>
                    <div className="overflow-x-auto border border-[#E5E0D8] rounded-xl">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-[#1B315B] text-white">
                            {blog.tableData.headers.map((h: string, idx: number) => (
                              <th key={idx} className="p-3.5 font-bold uppercase tracking-wider border-r border-slate-700 last:border-0">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5E0D8]">
                          {blog.tableData.rows.map((row: string[], rIdx: number) => (
                            <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-[#FAF8F5]"}>
                              {row.map((cell: string, cIdx: number) => (
                                <td key={cIdx} className={`p-3.5 ${cIdx === 0 ? "font-bold text-[#1B315B]" : "text-[#475569]"}`}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* BOTTOM FOOTER LINE */}
            <div className="pt-6 border-t border-[#E5E0D8] flex flex-col-reverse sm:flex-row justify-between items-center gap-4 text-xs text-[#64748B]">
              <span className="font-semibold text-[#1B315B] bg-[#FFFDF5] px-3.5 py-2 rounded-lg border border-[#C5A059]/40 flex items-center gap-1.5 self-start sm:self-auto">
                <UserCheck className="w-4 h-4 text-[#C5A059]" /> Published by: <strong className="text-[#1B315B]">{blog.author || "Admissions Office"}</strong>
              </span>
              <Link
                href="/blog"
                className="px-5 py-2 bg-[#FAF8F5] hover:bg-[#1B315B] hover:text-[#C5A059] text-[#1B315B] font-bold rounded-lg border border-[#E5E0D8] transition w-full sm:w-auto text-center"
              >
                ← Return to All Blogs
              </Link>
            </div>

          </article>

        </div>
      </main>

      <Footer onOpenApplyModal={() => setIsApplyModalOpen(true)} />
      <ApplyModal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} />
      <SearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
      <FloatingActionButtons onOpenApplyModal={() => setIsApplyModalOpen(true)} />
    </div>
  );
}
