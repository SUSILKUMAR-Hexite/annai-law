import { admin, json, readBody } from "@/lib/blog/http";
import { createCategory, syncCategories } from "@/lib/blog/service";

export const dynamic = "force-dynamic";

export const GET = admin(async () => json({ categories: await syncCategories() }));

export const POST = admin(async (req: Request) => json({ category: await createCategory(await readBody(req)) }, 201));
