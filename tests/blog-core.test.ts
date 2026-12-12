import { test } from "node:test";
import assert from "node:assert/strict";
import {
  slugify,
  uniqueSlug,
  mergeCategories,
  cleanCategoryInput,
  cleanEnquiryForm,
  articlePath,
  readStats,
  validateLead,
  legacyToPost,
  DEFAULT_ENQUIRY_FORM,
  type Category,
} from "../src/lib/blog/core.ts";

const cat = (o: Partial<Category>): Category => ({
  id: o.id || o.slug || "x",
  name: "Name",
  slug: "name",
  description: "",
  image: "",
  imageAlt: "",
  sortOrder: 1,
  isActive: true,
  ...o,
});

test("slugify: accents, ampersand, symbols, length, fallback", () => {
  assert.equal(slugify("Crème Brûlée"), "creme-brulee");
  assert.equal(slugify("Law & Order"), "law-and-order");
  assert.equal(slugify("  B.A. LL.B. (5 Years)!! "), "b-a-ll-b-5-years");
  assert.equal(slugify("!!!"), "category");
  assert.equal(slugify("", "article"), "article");
  const long = slugify("word ".repeat(40));
  assert.ok(long.length <= 80);
  assert.ok(!long.endsWith("-"));
});

test("uniqueSlug: base, -2, -3, ignores own id", () => {
  const items = [cat({ id: "1", slug: "law" }), cat({ id: "2", slug: "law-2" })];
  assert.equal(uniqueSlug("new", items), "new");
  assert.equal(uniqueSlug("law", items), "law-3");
  assert.equal(uniqueSlug("law", items, "1"), "law");
});

test("mergeCategories: adds only missing names, case-insensitive, keeps order", () => {
  const stored = [cat({ id: "a", name: "Admissions", slug: "admissions", sortOrder: 1 }), cat({ id: "b", name: "Moot Court", slug: "moot-court", sortOrder: 2 })];
  const { items, added } = mergeCategories(stored, ["admissions", " Moot court ", "Legal Aid", "legal aid", ""]);
  assert.deepEqual(items.map((c) => c.name), ["Admissions", "Moot Court", "Legal Aid"]);
  assert.equal(added.length, 1);
  assert.equal(added[0].slug, "legal-aid");
  assert.equal(added[0].sortOrder, 3);
  assert.equal(added[0].isActive, true);
});

test("cleanCategoryInput: required name, duplicate name, taken typed slug, bad image dropped", () => {
  const items = [cat({ id: "a", name: "Admissions", slug: "admissions" })];
  assert.deepEqual(cleanCategoryInput({ name: "  " }, items), { error: "Category name is required" });
  assert.match((cleanCategoryInput({ name: "admissions" }, items) as { error: string }).error, /already exists/);
  assert.equal(
    (cleanCategoryInput({ name: "Other", slug: "Admissions" }, items) as { error: string }).error,
    "The address /blogs/admissions is already used by another category"
  );
  const ok = cleanCategoryInput({ name: "Legal Aid", image: "javascript:alert(1)", description: "x".repeat(300) }, items);
  assert.ok("category" in ok);
  if ("category" in ok) {
    assert.equal(ok.category.image, "");
    assert.equal(ok.category.slug, "legal-aid");
    assert.equal(ok.category.description.length, 240);
    assert.equal(ok.category.sortOrder, 2);
  }
  // editing keeps its own slug and name without tripping the duplicate checks
  const edit = cleanCategoryInput({ name: "Admissions", slug: "admissions" }, items, items[0]);
  assert.ok("category" in edit);
  assert.equal(cleanCategoryInput({ name: "X", image: "//evil.com/a.png" }, items).hasOwnProperty("category"), true);
  assert.equal((cleanCategoryInput({ name: "X", image: "//evil.com/a.png" }, items) as { category: Category }).category.image, "");
});

test("cleanEnquiryForm: defaults, caps, de-dup, showInterest false with no options", () => {
  assert.deepEqual(cleanEnquiryForm(null), DEFAULT_ENQUIRY_FORM);
  const f = cleanEnquiryForm({
    title: "t".repeat(100),
    subtitle: "",
    interestOptions: ["LL.B.", "ll.b.", "  ", "x".repeat(100)],
    showInterest: true,
  });
  assert.equal(f.title.length, 60);
  assert.equal(f.subtitle, "");
  assert.deepEqual(f.interestOptions, ["LL.B.", "x".repeat(80)]);
  const none = cleanEnquiryForm({ interestOptions: [], showInterest: true });
  assert.equal(none.showInterest, false);
  assert.equal(cleanEnquiryForm({ title: "   " }).title, DEFAULT_ENQUIRY_FORM.title);
  assert.equal(cleanEnquiryForm({ interestOptions: Array.from({ length: 40 }, (_, i) => `o${i}`) }).interestOptions.length, 30);
});

test("articlePath: no category, known, unknown, encoding", () => {
  const map = new Map([["moot court", "moot"]]);
  assert.equal(articlePath({ slug: "a", category: "" }, map), "/blog/a");
  assert.equal(articlePath({ slug: "a", category: "Moot Court" }, map), "/blog/moot/a");
  assert.equal(articlePath({ slug: "a", category: "Legal Aid" }, map), "/blog/legal-aid/a");
  assert.equal(articlePath({ slug: "a b" }, map), "/blog/a%20b");
});

test("readStats: words and read time", () => {
  assert.deepEqual(readStats("one two three"), { wordCount: 3, readTime: "~1 min read" });
  assert.equal(readStats("word ".repeat(1000)).readTime, "~5 min read");
  assert.equal(readStats("## Heading\n\n- **bold** item [link](https://x.com)").wordCount, 4);
});

test("validateLead: rules and normalisation", () => {
  const bad = validateLead({ name: "", email: "x@y", phone: "123" });
  assert.equal(bad.ok, false);
  if (!bad.ok) assert.deepEqual(Object.keys(bad.errors).sort(), ["email", "name", "phone"]);
  const good = validateLead({ name: " Asha ", email: "Asha@Example.COM", phone: "98765-43210", courseOfInterest: "LL.B.", blogSlug: "s" });
  assert.equal(good.ok, true);
  if (good.ok) {
    assert.equal(good.lead.email, "asha@example.com");
    assert.equal(good.lead.phone, "+91 9876543210");
    assert.equal(good.lead.name, "Asha");
  }
});

test("legacyToPost: promotes ### headings, adds Quick Answer and comparison table", () => {
  const p = legacyToPost({
    id: "blog-1",
    title: "Choosing a Law Degree",
    category: "Admissions",
    content: "Intro text.\n\n### First\nBody one.\n\n### Second\nBody two.",
    quickAnswer: "Short answer here.",
    tableData: { headers: ["A", "B"], rows: [["1", "2"]] },
    date: "May 2026",
    author: "Prof. X",
    image: "/images/a.png",
  });
  assert.equal(p.slug, "choosing-a-law-degree");
  assert.equal(p.legacyId, "blog-1");
  assert.match(p.content, /^Intro text\.\n\n## Quick Answer\n\nShort answer here\.\n\n## First/);
  assert.equal(p.comparisonTables[0].headers[0], "A");
  assert.equal(new Date(p.publishedAt).getMonth(), 4);
});
