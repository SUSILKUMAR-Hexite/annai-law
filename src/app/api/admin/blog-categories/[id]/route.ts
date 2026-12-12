import { admin, json, readBody } from "@/lib/blog/http";
import { deleteCategory, updateCategory } from "@/lib/blog/service";

export const dynamic = "force-dynamic";
type Ctx = { params: Promise<{ id: string }> };

export const PUT = admin(async (req: Request, ctx: Ctx) =>
  json({ category: await updateCategory((await ctx.params).id, await readBody(req)) })
);

export const DELETE = admin(async (req: Request, ctx: Ctx) =>
  json(await deleteCategory((await ctx.params).id, new URL(req.url).searchParams.get("moveTo")))
);
