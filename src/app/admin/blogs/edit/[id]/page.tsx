"use client";

import { use } from "react";
import PostEditor from "@/components/blog/admin/PostEditor";

export default function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <PostEditor key={id} id={id} />;
}
