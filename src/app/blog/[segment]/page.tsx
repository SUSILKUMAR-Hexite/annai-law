import { notFound, permanentRedirect } from "next/navigation";
import { resolveShortAddress } from "@/lib/blog/service";

export const dynamic = "force-dynamic";

/** Short or old address (/blog/<slug>, old /blog/<id>): send to the article's canonical address. */
export default async function ShortBlogAddress({ params }: { params: Promise<{ segment: string }> }) {
  const { segment } = await params;
  const target = await resolveShortAddress(decodeURIComponent(segment));
  if (!target) notFound();
  permanentRedirect(target);
}
