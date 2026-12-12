import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, FolderOpen } from "lucide-react";
import PublicShell from "@/components/blog/PublicShell";
import SubpageHeaderBanner from "@/components/SubpageHeaderBanner";
import { publicCategories } from "@/lib/blog/service";
import { BRAND } from "@/lib/blog/core";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `Blog & Legal Knowledge Center | ${BRAND}`,
  description: "Guides on law admissions, legal education, moot court practice and legal careers from Annai College of Law.",
  alternates: { canonical: "/blogs" },
};

export default async function BlogsHome() {
  const cats = await publicCategories();
  return (
    <PublicShell>
      <SubpageHeaderBanner
        category="Legal Articles & Guidance"
        title="Blog & Legal Knowledge Center"
        subtitle="Explore legal education guides, law admission advice, moot court practice tutorials, and legal career articles."
      />
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {cats.length === 0 ? (
            <div className="text-center py-20 text-[#64748B] space-y-3">
              <BookOpen className="w-10 h-10 mx-auto text-[#C5A059]" />
              <p>No articles have been published yet. Please check back soon.</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cats.map((c) => (
                <Link
                  key={c.id}
                  href={`/blogs/${c.slug}`}
                  className="group bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden shadow-sm hover:border-[#C5A059] hover:shadow-md transition flex flex-col"
                >
                  <div className="aspect-[4/3] bg-[#F1EEE6] overflow-hidden">
                    {c.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.image} alt={c.imageAlt || c.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#C5A059]">
                        <FolderOpen className="w-12 h-12" />
                      </div>
                    )}
                  </div>
                  <div className="p-5 space-y-2 flex-grow flex flex-col">
                    <h2 className="text-xl font-bold text-[#1B315B] group-hover:text-[#9A7A3A] transition">{c.name}</h2>
                    {c.description && <p className="text-sm text-[#64748B] line-clamp-3">{c.description}</p>}
                    <p className="mt-auto pt-2 text-xs font-bold uppercase tracking-wider text-[#9A7A3A]">
                      {c.publishedCount} {c.publishedCount === 1 ? "article" : "articles"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
