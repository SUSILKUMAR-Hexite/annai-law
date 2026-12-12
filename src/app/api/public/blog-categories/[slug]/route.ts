import { handle, json } from "@/lib/blog/http";
import { publicCategoryPage } from "@/lib/blog/service";

export const dynamic = "force-dynamic";

export const GET = handle(async (_req: Request, ctx: { params: Promise<{ slug: string }> }) => {
  const { slug } = await ctx.params;
  const r = await publicCategoryPage(decodeURIComponent(slug));
  if (!r) return json({ success: false, message: "Category not found" }, 404);
  return json(r);
});
