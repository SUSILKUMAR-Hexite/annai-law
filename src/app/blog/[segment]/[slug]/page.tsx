import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import PublicShell from "@/components/blog/PublicShell";
import ArticleView, { type ViewPost } from "@/components/blog/ArticleView";
import PreviewLoader from "@/components/blog/PreviewLoader";
import { getPublicPost, readEnquiryForm } from "@/lib/blog/service";
import { articleJsonLd, ldString } from "@/lib/blog/jsonld";
import { BRAND, siteUrl } from "@/lib/blog/core";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ segment: string; slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const plain = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
const samePath = (a: string, b: string) => {
  const parts = (p: string) => p.split("/").filter(Boolean).map((x) => decodeURIComponent(x));
  const pa = parts(a);
  const pb = parts(b);
  return pa.length === pb.length && pa.every((x, i) => x === pb[i]);
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sp = await searchParams;
  if (sp.preview === "true") return { title: `Draft Preview | ${BRAND}`, robots: { index: false, follow: false } };
  const r = await getPublicPost(decodeURIComponent(slug), { countView: false }).catch(() => null);
  if (!r) return { title: `Article not found | ${BRAND}` };
  const p = r.data;
  const url = siteUrl() + r.path;
  const image = p.ogImage || p.coverImage || undefined;
  const description = p.metaDescription || p.excerpt || undefined;
  return {
    title: p.metaTitle || p.title,
    description,
    alternates: { canonical: p.canonicalUrl || url },
    openGraph: {
      type: "article",
      title: p.metaTitle || p.title,
      description,
      url,
      siteName: BRAND,
      images: image && !image.startsWith("data:") ? [{ url: image }] : undefined,
      publishedTime: new Date(p.publishedAt).toISOString(),
      modifiedTime: new Date(p.updatedAt).toISOString(),
      authors: [p.authorName],
      tags: p.tags,
    },
    twitter: { card: image ? "summary_large_image" : "summary", title: p.metaTitle || p.title, description, images: image ? [image] : undefined },
  };
}

export default async function ArticlePage({ params, searchParams }: Props) {
  const { segment, slug } = await params;
  const sp = await searchParams;
  const form = await readEnquiryForm();

  if (sp.preview === "true") {
    return (
      <PublicShell>
        <PreviewLoader slug={decodeURIComponent(slug)} form={plain(form)} />
      </PublicShell>
    );
  }

  const r = await getPublicPost(decodeURIComponent(slug));
  if (!r) notFound();
  if (!samePath(`/blog/${segment}/${slug}`, r.path)) permanentRedirect(r.path);

  const ld = articleJsonLd(r.data, r.path);
  return (
    <PublicShell>
      {ld.map((o, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldString(o) }} />
      ))}
      <ArticleView post={plain(r.data) as unknown as ViewPost} related={plain(r.related) as never} category={r.category} form={plain(form)} />
    </PublicShell>
  );
}
