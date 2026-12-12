import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import PublicShell from "@/components/blog/PublicShell";
import PostCard from "@/components/blog/PostCard";
import { publicCategoryPage } from "@/lib/blog/service";
import { BRAND } from "@/lib/blog/core";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ categorySlug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await publicCategoryPage(decodeURIComponent((await params).categorySlug)).catch(() => null);
  if (!r) return { title: `Category not found | ${BRAND} Blog`, robots: { index: false } };
  return {
    title: `${r.category.name} | ${BRAND} Blog`,
    description: r.category.description || `Articles about ${r.category.name} from ${BRAND}.`,
    alternates: { canonical: `/blogs/${r.category.slug}` },
  };
}

export default async function BlogCategoryPage({ params }: Props) {
  const r = await publicCategoryPage(decodeURIComponent((await params).categorySlug));
  return (
    <PublicShell>
      <section className="bg-[#1B315B] text-white py-12 sm:py-16 border-b-2 border-[#C5A059]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-slate-300">
            <Link href="/" className="flex items-center gap-1 hover:text-[#C5A059]">
              <Home className="w-3 h-3 text-[#C5A059]" /> Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/blogs" className="hover:text-[#C5A059]">
              Blog
            </Link>
            {r && (
              <>
                <ChevronRight className="w-3 h-3" />
                <span className="text-[#C5A059] font-bold">{r.category.name}</span>
              </>
            )}
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold">{r ? r.category.name : "Category not found"}</h1>
          {r?.category.description && <p className="text-slate-300 max-w-3xl">{r.category.description}</p>}
        </div>
      </section>
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {!r ? (
            <div className="text-center py-16 space-y-4">
              <p className="text-[#64748B]">This category does not exist or has no published articles.</p>
              <Link href="/blogs" className="font-semibold text-[#9A7A3A] underline">
                See all blog categories
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {r.posts.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
