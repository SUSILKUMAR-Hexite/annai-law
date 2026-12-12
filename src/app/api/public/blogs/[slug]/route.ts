import { handle, isAdmin, json } from "@/lib/blog/http";
import { getPublicPost } from "@/lib/blog/service";

export const dynamic = "force-dynamic";

export const GET = handle(async (req: Request, ctx: { params: Promise<{ slug: string }> }) => {
  const { slug } = await ctx.params;
  const admin = isAdmin(req);
  const preview = new URL(req.url).searchParams.get("preview") === "true";
  const r = await getPublicPost(decodeURIComponent(slug), { isAdmin: admin, countView: !(admin && preview) });
  if (!r) return json({ success: false, message: "Article not found" }, 404);
  const headers = r.preview ? { "X-Robots-Tag": "noindex", "Cache-Control": "no-store" } : undefined;
  return json({ success: true, ...r }, { headers });
});
