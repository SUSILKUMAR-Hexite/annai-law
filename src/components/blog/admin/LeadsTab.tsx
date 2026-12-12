"use client";

import React, { useEffect, useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { adminFetch, getCreds } from "@/lib/blog/adminClient";
import { Button, useToast } from "./ui";

type Lead = { id: string; name: string; email: string; phone: string; interest: string | null; blogSlug: string | null; createdAt: string };

export default function LeadsTab() {
  const toast = useToast();
  const [leads, setLeads] = useState<Lead[] | null>(null);

  useEffect(() => {
    adminFetch<{ leads: Lead[] }>("/api/admin/leads")
      .then((r) => setLeads(r.leads))
      .catch((e) => {
        toast("error", e.message);
        setLeads([]);
      });
  }, [toast]);

  const exportCsv = async () => {
    const c = getCreds();
    if (!c) return;
    try {
      const r = await fetch("/api/admin/leads?format=csv", { headers: { "x-cms-key": c.key, "x-cms-pin": c.pin } });
      if (!r.ok) throw new Error("Could not export the enquiries");
      const url = URL.createObjectURL(await r.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = `blog-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      toast("error", (e as Error).message);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-[#64748B]">Enquiries sent from the “Enquire Now” form beside blog articles, newest first.</p>
        <Button variant="ghost" onClick={exportCsv} disabled={!leads?.length}>
          <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>
      <div className="bg-white border border-[#E5E0D8] rounded-xl overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-[#FAF8F5] text-left text-xs uppercase tracking-wider text-[#64748B]">
            <tr>
              <th className="px-4 py-3">Received</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Interested in</th>
              <th className="px-4 py-3">Article</th>
            </tr>
          </thead>
          <tbody>
            {leads === null ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center">
                  <Loader2 className="w-5 h-5 animate-spin inline text-[#64748B]" />
                </td>
              </tr>
            ) : leads.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-[#64748B]">
                  No enquiries yet.
                </td>
              </tr>
            ) : (
              leads.map((l) => (
                <tr key={l.id} className="border-t border-[#F1EEE6]">
                  <td className="px-4 py-3 whitespace-nowrap text-[#64748B]">
                    {new Date(l.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                  </td>
                  <td className="px-4 py-3 font-semibold">{l.name}</td>
                  <td className="px-4 py-3">
                    <a href={`mailto:${l.email}`} className="text-[#9A7A3A] hover:underline">
                      {l.email}
                    </a>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <a href={`tel:${l.phone.replace(/\s/g, "")}`} className="hover:underline">
                      {l.phone}
                    </a>
                  </td>
                  <td className="px-4 py-3 text-[#475569]">{l.interest || "–"}</td>
                  <td className="px-4 py-3 text-[#475569] max-w-[260px] truncate">{l.blogSlug || "–"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
