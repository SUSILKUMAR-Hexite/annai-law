"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FileText, FolderTree, Inbox, Settings2 } from "lucide-react";
import ArticlesTab from "@/components/blog/admin/ArticlesTab";
import CategoriesTab from "@/components/blog/admin/CategoriesTab";
import FormSettingsTab from "@/components/blog/admin/FormSettingsTab";
import LeadsTab from "@/components/blog/admin/LeadsTab";

const TABS = [
  { id: "articles", label: "Articles", Icon: FileText },
  { id: "categories", label: "Categories", Icon: FolderTree },
  { id: "form", label: "Enquire Now form", Icon: Settings2 },
  { id: "leads", label: "Enquiries", Icon: Inbox },
] as const;

function AdminBlogs() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const tab = TABS.some((t) => t.id === sp.get("tab")) ? (sp.get("tab") as (typeof TABS)[number]["id"]) : "articles";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Blog</h1>
        <Link href="/admin/blogs/new" className="bg-[#C5A059] hover:bg-[#B08D48] text-[#1B315B] font-semibold text-sm rounded-lg px-4 py-2">
          + New article
        </Link>
      </div>
      <nav className="flex gap-1 border-b border-[#E5E0D8] overflow-x-auto">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => router.replace(id === "articles" ? pathname : `${pathname}?tab=${id}`)}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px whitespace-nowrap ${
              tab === id ? "border-[#C5A059] text-[#1B315B]" : "border-transparent text-[#64748B] hover:text-[#1B315B]"
            }`}
          >
            <Icon className="w-4 h-4" /> {label}
          </button>
        ))}
      </nav>
      {tab === "articles" && <ArticlesTab />}
      {tab === "categories" && <CategoriesTab />}
      {tab === "form" && <FormSettingsTab />}
      {tab === "leads" && <LeadsTab />}
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <AdminBlogs />
    </Suspense>
  );
}
