"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ExternalLink, FolderOpen, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { adminFetch, AdminError } from "@/lib/blog/adminClient";
import { slugify, type CategoryWithCounts } from "@/lib/blog/core";
import ImagePicker from "./ImagePicker";
import { Button, Field, Modal, Switch, inputCls, useToast } from "./ui";

type Draft = { id?: string; name: string; slug: string; description: string; image: string; imageAlt: string; isActive: boolean };
const EMPTY: Draft = { name: "", slug: "", description: "", image: "", imageAlt: "", isActive: true };

export default function CategoriesTab() {
  const toast = useToast();
  const [list, setList] = useState<CategoryWithCounts[] | null>(null);
  const [edit, setEdit] = useState<Draft | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [del, setDel] = useState<CategoryWithCounts | null>(null);
  const [moveTo, setMoveTo] = useState("");

  const load = useCallback(async () => {
    try {
      setList((await adminFetch<{ categories: CategoryWithCounts[] }>("/api/admin/blog-categories")).categories);
    } catch (e) {
      toast("error", (e as Error).message);
      setList([]);
    }
  }, [toast]);

  useEffect(() => {
    adminFetch<{ categories: CategoryWithCounts[] }>("/api/admin/blog-categories")
      .then((r) => setList(r.categories))
      .catch((e) => {
        toast("error", e.message);
        setList([]);
      });
  }, [toast]);

  const open = (c?: CategoryWithCounts) => {
    setEdit(c ? { id: c.id, name: c.name, slug: c.slug, description: c.description, image: c.image, imageAlt: c.imageAlt, isActive: c.isActive } : { ...EMPTY });
    setSlugTouched(!!c);
  };

  const save = async () => {
    if (!edit) return;
    setSaving(true);
    try {
      const body = JSON.stringify({ ...edit, slug: slugTouched ? edit.slug : edit.id ? edit.slug : "" });
      if (edit.id) await adminFetch(`/api/admin/blog-categories/${edit.id}`, { method: "PUT", body });
      else await adminFetch("/api/admin/blog-categories", { method: "POST", body });
      toast("ok", edit.id ? "Category saved" : "Category added");
      setEdit(null);
      load();
    } catch (e) {
      toast("error", (e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (c: CategoryWithCounts) => {
    try {
      await adminFetch(`/api/admin/blog-categories/${c.id}`, { method: "PUT", body: JSON.stringify({ isActive: !c.isActive }) });
      load();
    } catch (e) {
      toast("error", (e as Error).message);
    }
  };

  const move = async (i: number, dir: -1 | 1) => {
    if (!list) return;
    const ids = list.map((c) => c.id);
    const j = i + dir;
    if (j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]];
    setList(ids.map((id) => list.find((c) => c.id === id)!));
    try {
      await adminFetch("/api/admin/blog-categories/order", { method: "PUT", body: JSON.stringify({ ids }) });
    } catch (e) {
      toast("error", (e as Error).message);
      load();
    }
  };

  const remove = async () => {
    if (!del) return;
    try {
      const q = del.postCount > 0 ? `?moveTo=${encodeURIComponent(moveTo)}` : "";
      await adminFetch(`/api/admin/blog-categories/${del.id}${q}`, { method: "DELETE" });
      toast("ok", "Category deleted");
      setDel(null);
      setMoveTo("");
      load();
    } catch (e) {
      toast("error", e instanceof AdminError ? e.message : "Could not delete the category");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button variant="gold" onClick={() => open()}>
          <Plus className="w-4 h-4" /> Add category
        </Button>
      </div>

      <div className="bg-white border border-[#E5E0D8] rounded-xl divide-y divide-[#F1EEE6]">
        {list === null ? (
          <div className="p-10 text-center">
            <Loader2 className="w-5 h-5 animate-spin inline text-[#64748B]" />
          </div>
        ) : list.length === 0 ? (
          <p className="p-10 text-center text-sm text-[#64748B]">No categories yet.</p>
        ) : (
          list.map((c, i) => (
            <div key={c.id} className="flex flex-wrap items-center gap-4 p-4">
              <div className="w-20 aspect-[4/3] rounded-lg overflow-hidden bg-[#F1EEE6] flex items-center justify-center shrink-0">
                {c.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.image} alt="" className="w-full h-full object-cover" />
                ) : (
                  <FolderOpen className="w-6 h-6 text-[#C5A059]" />
                )}
              </div>
              <div className="flex-1 min-w-[180px]">
                <p className="font-semibold">{c.name}</p>
                <a href={`/blogs/${c.slug}`} target="_blank" rel="noreferrer" className="text-xs text-[#9A7A3A] hover:underline inline-flex items-center gap-1">
                  /blogs/{c.slug} <ExternalLink className="w-3 h-3" />
                </a>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {c.publishedCount} published / {c.postCount} total
                  {c.isActive && c.publishedCount === 0 && " · hidden on the blog until an article is published"}
                </p>
              </div>
              <Switch checked={c.isActive} onChange={() => toggleActive(c)} label={c.isActive ? "Active" : "Hidden"} />
              <div className="flex items-center gap-1">
                <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className="p-2 rounded-lg hover:bg-[#F1EEE6] disabled:opacity-30" aria-label="Move up">
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button type="button" disabled={i === list.length - 1} onClick={() => move(i, 1)} className="p-2 rounded-lg hover:bg-[#F1EEE6] disabled:opacity-30" aria-label="Move down">
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => open(c)} className="p-2 rounded-lg hover:bg-[#F1EEE6]" aria-label="Edit">
                  <Pencil className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => (setDel(c), setMoveTo(""))} className="p-2 rounded-lg hover:bg-red-50 text-red-600" aria-label="Delete">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      <p className="text-xs text-[#64748B]">
        Categories that articles already use appear here automatically. Renaming one renames it on its articles.
      </p>

      {edit && (
        <Modal title={edit.id ? "Edit category" : "Add category"} onClose={() => setEdit(null)} wide>
          <div className="space-y-4">
            <Field label="Name" required count={edit.name.length} max={60}>
              <input
                className={inputCls}
                maxLength={60}
                value={edit.name}
                onChange={(e) => setEdit({ ...edit, name: e.target.value, slug: slugTouched ? edit.slug : slugify(e.target.value) })}
              />
            </Field>
            <Field label="Page address" hint="Changing it breaks links people have already shared.">
              <div className="flex rounded-lg border border-[#E5E0D8] overflow-hidden">
                <span className="px-3 flex items-center bg-[#F8F6F0] text-sm text-[#64748B] border-r border-[#E5E0D8]">/blogs/</span>
                <input
                  className="flex-1 px-3 py-2 text-sm focus:outline-none"
                  value={edit.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setEdit({ ...edit, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-") });
                  }}
                />
              </div>
            </Field>
            <Field label="Description" count={edit.description.length} max={240}>
              <textarea className={inputCls} rows={3} maxLength={240} value={edit.description} onChange={(e) => setEdit({ ...edit, description: e.target.value })} />
            </Field>
            <Field label="Image (4:3)">
              <ImagePicker value={edit.image} onChange={(image) => setEdit({ ...edit, image })} aspect={4 / 3} outputWidth={1200} />
            </Field>
            <Field label="Image description (alt text)" count={edit.imageAlt.length} max={160}>
              <input className={inputCls} maxLength={160} value={edit.imageAlt} onChange={(e) => setEdit({ ...edit, imageAlt: e.target.value })} />
            </Field>
            <Switch checked={edit.isActive} onChange={(isActive) => setEdit({ ...edit, isActive })} label="Active (shown on the blog)" />
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="ghost" onClick={() => setEdit(null)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={save} disabled={saving || !edit.name.trim()}>
                {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {del && (
        <Modal title="Delete category?" onClose={() => setDel(null)}>
          <div className="space-y-4 text-sm text-[#475569]">
            {del.postCount > 0 ? (
              <>
                <p>
                  “{del.name}” has {del.postCount} article(s). Choose where they should go first.
                </p>
                <Field label={`Move its ${del.postCount} article(s) to…`} required>
                  <select className={inputCls} value={moveTo} onChange={(e) => setMoveTo(e.target.value)}>
                    <option value="">Choose a category</option>
                    {(list || [])
                      .filter((c) => c.id !== del.id)
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                  </select>
                </Field>
              </>
            ) : (
              <p>“{del.name}” has no articles and will be deleted.</p>
            )}
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setDel(null)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={remove} disabled={del.postCount > 0 && !moveTo}>
                Delete
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
