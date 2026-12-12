import { admin, json, readBody } from "@/lib/blog/http";
import { reorderCategories } from "@/lib/blog/service";

export const dynamic = "force-dynamic";

export const PUT = admin(async (req: Request) => json({ categories: await reorderCategories((await readBody(req)).ids) }));
