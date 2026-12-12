"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import SearchModal from "@/components/SearchModal";
import FloatingActionButtons from "@/components/FloatingActionButtons";

export default function PublicShell({ children }: { children: React.ReactNode }) {
  const [apply, setApply] = useState(false);
  const [search, setSearch] = useState(false);
  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1B315B] flex flex-col font-sans">
      <Header onOpenApplyModal={() => setApply(true)} onOpenSearchModal={() => setSearch(true)} />
      <main className="flex-grow">{children}</main>
      <Footer onOpenApplyModal={() => setApply(true)} />
      <ApplyModal isOpen={apply} onClose={() => setApply(false)} />
      <SearchModal isOpen={search} onClose={() => setSearch(false)} />
      <FloatingActionButtons onOpenApplyModal={() => setApply(true)} />
    </div>
  );
}
