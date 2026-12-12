import { admin, json } from "@/lib/blog/http";
import { importLegacy } from "@/lib/blog/service";
import { DEFAULT_CMS_DATA } from "@/data/defaultCmsData";
import { prisma } from "@/lib/prisma";
import { usesPostgres } from "@/lib/blog/store";

export const dynamic = "force-dynamic";

/** Copies the articles from the old Knowledge Center (CMS "blogs" JSON) into the blog tables. */
export const POST = admin(async () => {
  let blogs: Record<string, unknown>[] = DEFAULT_CMS_DATA.blogs || [];
  if (usesPostgres()) {
    const row = await prisma.cmsContent.findUnique({ where: { section: "blogs" } }).catch(() => null);
    try {
      const data = row ? JSON.parse(row.data) : null;
      if (Array.isArray(data)) blogs = data;
    } catch {
      /* keep defaults */
    }
  }
  return json({ success: true, ...(await importLegacy(blogs)) });
});
