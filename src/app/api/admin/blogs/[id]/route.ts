import { admin, json, readBody } from "@/lib/blog/http";
import { deletePost, getPostById, updatePost } from "@/lib/blog/service";

export const dynamic = "force-dynamic";
type Ctx = { params: Promise<{ id: string }> };

export const GET = admin(async (_req: Request, ctx: Ctx) => json({ success: true, data: await getPostById((await ctx.params).id) }));

export const PUT = admin(async (req: Request, ctx: Ctx) =>
  json({ success: true, data: await updatePost((await ctx.params).id, await readBody(req)) })
);

export const DELETE = admin(async (_req: Request, ctx: Ctx) => json({ success: true, ...(await deletePost((await ctx.params).id)) }));
