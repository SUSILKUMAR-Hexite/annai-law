"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Eye, FileText, Loader2, Pencil, Search, Trash2, Download, BarChart3, FilePen, CheckCircle2 } from "lucide-react";
import { adminFetch } from "@/lib/blog/adminClient";
import { Button, Modal, Switch, inputCls, useToast } from "./ui";

type Row = {
  id: string;
  title: string;
  slug: string;
  category: string;
  isPublished: boolean;
  isFeatured: boolean;
  views: number;
  updatedAt: string;
  publishedAt: string;
  path: string;
};
type Stats = { total: number; published: number; drafts: number; totalViews: number };

export default function ArticlesTab() {
  const toast = useToast();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [confirm, setConfirm] = useState<Row | null>(null);
  const [importing, setImporting] = useState(false);

  const load = useCallback(async () => {
    const q = new URLSearchParams();
    if (search.trim()) q.set("search", search.trim());
    if (status) q.set("status", status);
    try {
      const r = await adminFetch<{ data: Row[]; stats: Stats }>(`/api/admin/blogs?${q}`);
      setRows(r.data);
      setStats(r.stats);
    } catch (e) {
      toast("error", (e as Error).message);
      setRows([]);
    }
  }, [search, status, toast]);

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  const togglePublish = async (r: Row) => {
    try {
      const res = await adminFetch<{ isPublished: boolean }>(`/api/admin/blogs/${r.id}/publish`, { method: "PATCH" });
      toast("ok", res.isPublished ? "Published" : "Moved to drafts");
      load();
    } catch (e) {
      toast("error", (e as Error).message);
    }
  };

  const remove = async (r: Row) => {
    try {
      await adminFetch(`/api/admin/blogs/${r.id}`, { method: "DELETE" });
      toast("ok", "Article deleted");
      setConfirm(null);
      load();
    } catch (e) {
      toast("error", (e as Error).message);
    }
  };

  const importLegacy = async () => {
    setImporting(true);
    try {
      const r = await adminFetch<{ imported: number; skipped: number }>("/api/admin/blogs/import-legacy", { method: "POST" });
      toast("ok", r.imported ? `Imported ${r.imported} article(s)` : "Nothing new to import: those articles are already here.");
      load();
    } catch (e) {
      toast("error", (e as Error).message);
    } finally {
      setImporting(false);
    }
  };

  const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const cards = [
    { label: "Total", value: stats?.total, Icon: FileText },
    { label: "Published", value: stats?.published, Icon: CheckCircle2 },
    { label: "Drafts", value: stats?.drafts, Icon: FilePen },
    { label: "Total views", value: stats?.totalViews, Icon: BarChart3 },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {cards.map(({ label, value, Icon }) => (
          <div key={label} className="bg-white border border-[#E5E0D8] rounded-xl p-4">
            <p className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5">
              <Icon className="w-4 h-4 text-[#C5A059]" /> {label}
            </p>
            <p className="text-2xl font-bold mt-1">{value === undefined ? "–" : value.toLocaleString("en-IN")}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
          <input className={`${inputCls} pl-9`} placeholder="Search titles, excerpts, tags" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className={`${inputCls} w-auto`} value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
          <option value="">All</option>
          <option value="published">Published</option>
          <option value="draft">Drafts</option>
        </select>
        <Button variant="ghost" onClick={importLegacy} disabled={importing} title="Copy the articles from the old Knowledge Center into the blog">
          {importing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />} Import existing articles
        </Button>
      </div>

      <div className="bg-white border border-[#E5E0D8] rounded-xl overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-[#FAF8F5] text-left text-xs uppercase tracking-wider text-[#64748B]">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Published</th>
              <th className="px-4 py-3 text-right">Views</th>
              <th className="px-4 py-3">Updated</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows === null ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-[#64748B]">
                  <Loader2 className="w-5 h-5 animate-spin inline" />
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-[#64748B]">
                  No articles found. Create one, or use “Import existing articles” to bring in the old Knowledge Center posts.
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id} className="border-t border-[#F1EEE6] hover:bg-[#FDFCF9]">
                  <td className="px-4 py-3 max-w-[380px]">
                    <Link href={`/admin/blogs/edit/${r.id}`} className="font-semibold hover:text-[#9A7A3A] line-clamp-2">
                      {r.title}
                    </Link>
                    <span className="text-[11px] text-[#94A3B8]">
                      {r.path}
                      {r.isFeatured && <span className="ml-2 text-[#9A7A3A] font-semibold">★ Featured</span>}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#475569] whitespace-nowrap">{r.category}</td>
                  <td className="px-4 py-3">
                    <Switch checked={r.isPublished} onChange={() => togglePublish(r)} label={r.isPublished ? "Live" : "Draft"} />
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{r.views.toLocaleString("en-IN")}</td>
                  <td className="px-4 py-3 text-[#64748B] whitespace-nowrap">{fmt(r.updatedAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Link href={`/admin/blogs/edit/${r.id}`} className="p-2 rounded-lg hover:bg-[#F1EEE6]" title="Edit" aria-label="Edit">
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => window.open(`${r.path}?preview=true`, "_blank")}
                        className="p-2 rounded-lg hover:bg-[#F1EEE6]"
                        title="Preview"
                        aria-label="Preview"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button type="button" onClick={() => setConfirm(r)} className="p-2 rounded-lg hover:bg-red-50 text-red-600" title="Delete" aria-label="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {confirm && (
        <Modal title="Delete article?" onClose={() => setConfirm(null)}>
          <p className="text-sm text-[#475569]">
            “{confirm.title}” will be deleted permanently. This cannot be undone.
          </p>
          <div className="flex justify-end gap-2 mt-5">
            <Button variant="ghost" onClick={() => setConfirm(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => remove(confirm)}>
              Delete
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
