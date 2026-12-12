import { BRAND, LOGO_URL, siteUrl, type BlogPost } from "./core";
import { splitArticle, stripMarkdown, mergeFaqs } from "./sections";

function absolute(url: string | null | undefined): string | undefined {
  if (!url || /^data:/i.test(url)) return undefined;
  try {
    return new URL(url, siteUrl()).toString();
  } catch {
    return undefined;
  }
}

/** JSON-LD objects for an article page (published, non-preview only). */
export function articleJsonLd(post: BlogPost, path: string): object[] {
  const url = siteUrl() + path;
  const split = splitArticle(post.content);
  const faqs = mergeFaqs(split.faqs, post.faqs || []);
  const out: object[] = [];
  const description = post.metaDescription || post.excerpt || undefined;
  const image = absolute(post.ogImage || post.coverImage);
  const type = post.schemaType === "FAQPage" && !faqs.length ? "Article" : post.schemaType;

  if (type === "HowTo") {
    out.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: post.title,
      description,
      image,
      step: split.sections.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.title,
        text: stripMarkdown(s.body).slice(0, 500),
        url: `${url}#${s.id}`,
      })),
    });
  } else if (type !== "FAQPage") {
    out.push({
      "@context": "https://schema.org",
      "@type": type === "BlogPosting" ? "BlogPosting" : "Article",
      headline: post.title,
      description,
      image,
      datePublished: new Date(post.publishedAt).toISOString(),
      dateModified: new Date(post.updatedAt || post.publishedAt).toISOString(),
      author: { "@type": "Person", name: post.authorName, ...(absolute(post.authorUrl) ? { url: absolute(post.authorUrl) } : {}) },
      publisher: {
        "@type": "Organization",
        name: post.publisherName || BRAND,
        logo: { "@type": "ImageObject", url: absolute(LOGO_URL) },
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    });
  }

  if (faqs.length) {
    out.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: stripMarkdown(f.question),
        acceptedAnswer: { "@type": "Answer", text: stripMarkdown(f.answer) },
      })),
    });
  }
  return out;
}

/** Safe to drop inside <script type="application/ld+json">. */
export const ldString = (o: object) => JSON.stringify(o).replace(/</g, "\\u003c");
