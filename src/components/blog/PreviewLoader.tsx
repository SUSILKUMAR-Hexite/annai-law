"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import ArticleView, { type RelatedPost, type ViewPost } from "./ArticleView";
import { getCreds } from "@/lib/blog/adminClient";
import type { EnquiryForm } from "@/lib/blog/core";

type Loaded = {
  data: ViewPost;
  related: RelatedPost[];
  category: { name: string; slug: string; isPublic?: boolean } | null;
  preview: boolean;
};

/** Draft preview: fetched in the browser with the admin's CMS key, so drafts never reach anonymous visitors. */
export default function PreviewLoader({ slug, form }: { slug: string; form: EnquiryForm | null }) {
  const [state, setState] = useState<{ status: "loading" | "ok" | "missing"; data?: Loaded }>({ status: "loading" });

  useEffect(() => {
    const c = getCreds();
    const req = c
      ? fetch(`/api/public/blogs/${encodeURIComponent(slug)}?preview=true`, {
          headers: { "x-cms-key": c.key, "x-cms-pin": c.pin },
          cache: "no-store",
        })
      : Promise.resolve(null);
    req
      .then(async (r) => (r?.ok ? setState({ status: "ok", data: await r.json() }) : setState({ status: "missing" })))
      .catch(() => setState({ status: "missing" }));
  }, [slug]);

  if (state.status === "loading")
    return (
      <div className="py-32 flex justify-center text-[#64748B]">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  if (state.status === "missing" || !state.data)
    return (
      <div className="max-w-xl mx-auto py-24 px-4 text-center space-y-4">
        <h1 className="text-2xl font-bold">Preview not available</h1>
        <p className="text-[#64748B]">
          This article does not exist, or you are not logged in to the blog admin in this browser tab.
        </p>
        <Link href="/admin/blogs" className="inline-block font-semibold text-[#9A7A3A] underline">
          Go to the blog admin
        </Link>
      </div>
    );
  const d = state.data;
  return <ArticleView post={d.data} related={d.related} category={d.category} form={form} preview={d.preview} />;
}
