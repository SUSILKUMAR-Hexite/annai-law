"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import defaultBlogs from "../../data/blogs.json";
import { BookOpen, User, Calendar, Clock, ArrowRight } from "lucide-react";

export default function BlogPage() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [blogs, setBlogs] = useState<any[]>(defaultBlogs);

  useEffect(() => {
    fetch("/api/cms?section=blogs")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setBlogs(data.data);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0B132B] flex flex-col font-sans">
      <Header
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      <SubpageHeaderBanner
        category="Legal Articles & Guidance"
        title="Blog & Legal Knowledge Center"
        subtitle="Explore legal education guides, law admission advice, moot court practice tutorials, and legal career articles."
      />

      <section className="py-16 bg-[#F8F6F0] flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <Link
              key={blog.id || idx}
              href={`/blog/${blog.id}`}
              className="bg-white border border-[#E5E0D8] rounded-2xl p-6 space-y-4 shadow-sm hover:border-[#C5A059] transition cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {blog.image && (
                  <div className="relative h-48 w-full rounded-xl overflow-hidden border border-[#E5E0D8]">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      className="object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-bold text-[#C5A059] bg-[#FAF8F5] px-2.5 py-1 rounded border border-[#E5E0D8]">
                    {blog.category || "Blog Article"}
                  </span>
                  <span className="text-[11px] text-[#64748B] flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#C5A059]" /> {blog.readTime || "5 min read"}
                  </span>
                </div>
                <h2 className="text-lg font-bold font-serif text-[#0B132B] group-hover:text-[#C5A059] transition leading-snug">
                  {blog.title}
                </h2>
                <p className="text-xs text-[#64748B] leading-relaxed line-clamp-3">
                  {blog.excerpt || blog.content}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5E0D8] flex items-center justify-between text-xs font-bold text-[#0B132B]">
                <span className="text-[#C5A059] flex items-center gap-1 group-hover:underline">
                  Read Full Article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer onOpenApplyModal={() => setIsApplyModalOpen(true)} />
      <ApplyModal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} />
      <SearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
      <FloatingActionButtons onOpenApplyModal={() => setIsApplyModalOpen(true)} />
    </div>
  );
}
