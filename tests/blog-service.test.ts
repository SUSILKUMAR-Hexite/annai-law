// Service-level tests against the in-memory store (no database needed).
process.env.BLOG_STORE = "memory";
process.env.BLOG_SEED = "0";

import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { resetMemory } from "../src/lib/blog/store.ts";
import * as svc from "../src/lib/blog/service.ts";

beforeEach(() => resetMemory());

const params = (q = "") => new URLSearchParams(q);

test("drafts are hidden from visitors and visible to admins", async () => {
  const p = await svc.createPost({ title: "Draft one", content: "Hello", category: "News" });
  assert.equal(p.isPublished, false);
  assert.equal(await svc.getPublicPost(p.slug), null);
  const r = await svc.getPublicPost(p.slug, { isAdmin: true });
  assert.ok(r);
  assert.equal(r!.preview, true);
  assert.equal((await svc.listPublic(params())).data.length, 0);
});

test("a view counts once per published read and does not change updatedAt", async () => {
  const p = await svc.createPost({ title: "Live", content: "Body", isPublished: true });
  const before = (await svc.getPostById(p.id)).updatedAt.getTime();
  await new Promise((r) => setTimeout(r, 5));
  await svc.getPublicPost(p.slug);
  await svc.getPublicPost(p.slug);
  await svc.getPublicPost(p.slug, { countView: false });
  const after = await svc.getPostById(p.id);
  assert.equal(after.views, 2);
  assert.equal(after.updatedAt.getTime(), before);
});

test("slugs are unique and canonical path uses the category slug", async () => {
  const a = await svc.createPost({ title: "Same Title", content: "x", category: "Law & Order", isPublished: true });
  const b = await svc.createPost({ title: "Same Title", content: "x", category: "Law & Order", isPublished: true });
  assert.equal(a.slug, "same-title");
  assert.match(b.slug, /^same-title-\d{4}$/);
  const r = await svc.getPublicPost(a.slug);
  assert.equal(r!.path, "/blog/law-and-order/same-title");
  assert.equal(await svc.resolveShortAddress("same-title"), "/blog/law-and-order/same-title");
});

test("saving a post with a new category adds it to the list", async () => {
  await svc.createPost({ title: "A", content: "x", category: "Moot Court" });
  const cats = await svc.syncCategories();
  assert.deepEqual(cats.map((c) => c.name), ["Moot Court"]);
  assert.equal(cats[0].postCount, 1);
  assert.equal(cats[0].publishedCount, 0);
  assert.equal((await svc.publicCategories()).length, 0, "no published posts → not public");
});

test("renaming a category renames it on its posts (case-insensitive)", async () => {
  const p = await svc.createPost({ title: "A", content: "x", category: "admissions" });
  const [cat] = await svc.syncCategories();
  await svc.updateCategory(cat.id, { name: "Admissions 2027" });
  assert.equal((await svc.getPostById(p.id)).category, "Admissions 2027");
});

test("deleting a category with posts needs moveTo", async () => {
  const p = await svc.createPost({ title: "A", content: "x", category: "Old" });
  const other = await svc.createCategory({ name: "New Home" });
  const old = (await svc.syncCategories()).find((c) => c.name === "Old")!;
  await assert.rejects(svc.deleteCategory(old.id), (e: svc.ServiceError) => e.status === 409 && e.extra?.postCount === 1);
  await svc.deleteCategory(old.id, other.id);
  assert.equal((await svc.getPostById(p.id)).category, "New Home");
  assert.deepEqual((await svc.syncCategories()).map((c) => c.name), ["New Home"]);
});

test("category address clash is reported", async () => {
  await svc.createCategory({ name: "Careers" });
  await assert.rejects(svc.createCategory({ name: "Jobs", slug: "careers" }), /already used/);
  await assert.rejects(svc.createCategory({ name: "careers" }), /already exists/);
});

test("lead endpoint validates, stores and ignores honeypot submissions", async () => {
  await assert.rejects(svc.submitLead({ name: "", email: "x", phone: "1" }), (e: svc.ServiceError) => e.status === 400);
  assert.deepEqual(await svc.submitLead({ name: "Bot", email: "b@b.co", phone: "9876543210", website: "spam.example" }), { stored: false });
  assert.deepEqual(await svc.submitLead({ name: "Asha", email: "ASHA@Example.com", phone: "98765 43210", blogSlug: "x" }), { stored: true });
  const leads = await svc.listLeads();
  assert.equal(leads.length, 1);
  assert.equal(leads[0].email, "asha@example.com");
  assert.equal(leads[0].source, "BLOG_SIDEBAR_FORM");
  assert.equal(leads[0].note, "Captured from blog post: x");
});

test("partial update only changes the fields sent and recomputes read time", async () => {
  const p = await svc.createPost({ title: "T", excerpt: "keep me", content: "one two" });
  const u = await svc.updatePost(p.id, { content: Array(450).fill("word").join(" ") });
  assert.equal(u.excerpt, "keep me");
  assert.equal(u.wordCount, 450);
  assert.equal(u.readTime, "~2 min read");
});

test("legacy import is idempotent and old ids redirect", async () => {
  const legacy = [{ id: "blog-1", title: "Old Post", category: "Guides", content: "Intro.\n\n### Part\n\nText.", date: "May 2026" }];
  assert.deepEqual(await svc.importLegacy(legacy), { imported: 1, skipped: 0 });
  assert.deepEqual(await svc.importLegacy(legacy), { imported: 0, skipped: 1 });
  assert.equal(await svc.resolveShortAddress("blog-1"), "/blog/guides/old-post");
  assert.equal(await svc.resolveShortAddress("guides"), "/blogs/guides");
});

test("upload sniffing accepts real images only", () => {
  assert.equal(svc.sniffImage(new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0])), "image/jpeg");
  assert.equal(svc.sniffImage(new TextEncoder().encode("<svg xmlns='http://www.w3.org/2000/svg'></svg>")), null);
});
