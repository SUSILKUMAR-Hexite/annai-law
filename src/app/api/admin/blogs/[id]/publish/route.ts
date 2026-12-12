import { admin, json } from "@/lib/blog/http";
import { togglePublish } from "@/lib/blog/service";

export const dynamic = "force-dynamic";

export const PATCH = admin(async (_req: Request, ctx: { params: Promise<{ id: string }> }) =>
  json({ success: true, ...(await togglePublish((await ctx.params).id)) })
);
