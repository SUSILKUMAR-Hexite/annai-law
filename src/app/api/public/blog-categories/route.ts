import { handle, json } from "@/lib/blog/http";
import { publicCategories } from "@/lib/blog/service";

export const dynamic = "force-dynamic";

export const GET = handle(async () =>
  json({ categories: await publicCategories() }, { headers: { "Cache-Control": "no-cache" } })
);
