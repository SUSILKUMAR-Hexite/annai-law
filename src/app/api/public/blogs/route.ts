import { handle, json } from "@/lib/blog/http";
import { listPublic } from "@/lib/blog/service";

export const dynamic = "force-dynamic";

export const GET = handle(async (req: Request) => {
  const r = await listPublic(new URL(req.url).searchParams);
  return json({ success: true, ...r });
});
