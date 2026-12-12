import { admin, json, readBody } from "@/lib/blog/http";
import { createPost, listAdmin } from "@/lib/blog/service";

export const dynamic = "force-dynamic";

export const GET = admin(async (req: Request) => json({ success: true, ...(await listAdmin(new URL(req.url).searchParams)) }));

export const POST = admin(async (req: Request) => json({ success: true, data: await createPost(await readBody(req)) }, 201));
