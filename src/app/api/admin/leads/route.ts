import { admin, json } from "@/lib/blog/http";
import { listLeads } from "@/lib/blog/service";

export const dynamic = "force-dynamic";

const csvCell = (v: unknown) => {
  let s = v == null ? "" : v instanceof Date ? v.toISOString() : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // stop spreadsheet formula injection
  return `"${s.replace(/"/g, '""')}"`;
};

export const GET = admin(async (req: Request) => {
  const leads = await listLeads(5000);
  if (new URL(req.url).searchParams.get("format") === "csv") {
    const cols = ["createdAt", "name", "email", "phone", "interest", "blogSlug", "source", "note"] as const;
    const body = [cols.join(","), ...leads.map((l) => cols.map((c) => csvCell(l[c])).join(","))].join("\r\n");
    return new Response("﻿" + body, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="blog-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  }
  return json({ leads });
});
