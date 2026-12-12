import { handle } from "@/lib/blog/http";
import { getMedia } from "@/lib/blog/service";

export const dynamic = "force-dynamic";

export const GET = handle(async (_req: Request, ctx: { params: Promise<{ id: string }> }) => {
  const m = await getMedia((await ctx.params).id);
  if (!m) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(m.data), {
    headers: {
      "Content-Type": m.mimeType,
      "Content-Length": String(m.size),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'",
    },
  });
});
