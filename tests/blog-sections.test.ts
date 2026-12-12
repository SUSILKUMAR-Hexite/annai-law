import { test } from "node:test";
import assert from "node:assert/strict";
import {
  splitArticle,
  parseFaqs,
  mergeFaqs,
  quickAnswerParts,
  parseBlocks,
  parseInline,
  slugifyHeading,
  splitSentences,
  stripMarkdown,
  startsTable,
  readTable,
} from "../src/lib/blog/sections.ts";

// The sample article from the spec (Appendix B), used purely as parser input.
const SAMPLE = `Most sales teams lose leads in the first hour: nobody calls back fast enough. An AI voice agent calls every new lead within a minute.

This guide covers what the agent actually does on a call.

## Quick Answer

- An AI voice agent calls new leads automatically.
- It speaks English, Hindi and Tamil.
- Pricing is per connected minute.
- Most teams go live in under a week.
- A fifth point that must be dropped.

## What happens on a call

The agent dials the lead.

### The qualification questions

1. What are you looking for?
2. When do you plan to buy?

> Tip: keep the script under five questions.

## Human vs AI telecalling

| | Human team | AI voice agent |
|---|---|---|
| Calls per day | 80–120 | Thousands |
| Pipe \\| inside | a | b |

![The call dashboard](/uploads/blog/dashboard.webp)

## How to roll it out

1. Write your call script.
2. Connect your lead sources.

---

Read more in our [pricing guide](/pricing).

## FAQs

### Does the lead know they are talking to an AI?

Yes. The agent introduces itself as a virtual assistant.

### Can it transfer the call to my team?

Yes. The call is transferred live.

**What happens to the recording?** It is saved with the transcript.
`;

test("splitArticle: intro, quick answer (4 points max), sections, faqs", () => {
  const a = splitArticle(SAMPLE);
  assert.match(a.intro, /^Most sales teams/);
  assert.equal(a.introBlocks.length, 2);
  assert.ok(a.quickAnswer);
  assert.equal(a.quickAnswer!.id, "quick-answer");
  assert.equal(a.quickAnswer!.title, "Quick Answer");
  assert.equal(a.quickAnswer!.points.length, 4);
  assert.deepEqual(
    a.sections.map((s) => s.id),
    ["what-happens-on-a-call", "human-vs-ai-telecalling", "how-to-roll-it-out"]
  );
  assert.equal(a.faqId, "faqs");
  assert.equal(a.faqs.length, 3);
  assert.equal(a.faqs[2].question, "What happens to the recording?");
  assert.equal(a.faqs[2].answer, "It is saved with the transcript.");

  const call = a.sections[0].blocks;
  assert.deepEqual(call.map((b) => b.type), ["p", "h3", "ol", "quote"]);
  const table = a.sections[1].blocks.find((b) => b.type === "table");
  assert.ok(table && table.type === "table");
  if (table && table.type === "table") {
    assert.deepEqual(table.headers, ["", "Human team", "AI voice agent"]);
    assert.equal(table.rows[1][0], "Pipe | inside");
  }
  assert.ok(a.sections[1].blocks.some((b) => b.type === "img"));
  assert.ok(a.sections[2].blocks.some((b) => b.type === "hr"));
});

test("quick answer: text + list keeps text, list only, paragraph → grouped sentences", () => {
  assert.deepEqual(quickAnswerParts("Lead text.\n\n- a\n- b"), { text: "Lead text.", points: ["a", "b"] });
  assert.deepEqual(quickAnswerParts("- a\n- b\n- c\n- d\n- e").points, ["a", "b", "c", "d"]);
  const six = "One is here. Two is here. Three is here. Four is here. Five is here. Six is here.";
  const p = quickAnswerParts(six);
  assert.equal(p.text, "");
  assert.equal(p.points.length, 4);
  assert.equal(p.points.join(" "), six); // nothing dropped
  assert.deepEqual(quickAnswerParts("Only one sentence.").points, ["Only one sentence."]);
});

test("quick answer: heading variants and title after colon", () => {
  assert.equal(splitArticle("## Quick answer: what does it cost?\nIt is free.").quickAnswer?.title, "What does it cost?");
  assert.ok(splitArticle("## TL;DR\n- x").quickAnswer);
  assert.ok(splitArticle("## Short Answers\n- x").quickAnswer);
  assert.equal(splitArticle("## Quickly answering\n- x").quickAnswer, null);
});

test("sentence splitting keeps abbreviations like B.A. LL.B. together", () => {
  assert.deepEqual(splitSentences("The B.A. LL.B. course is five years. The LL.B. is three."), [
    "The B.A. LL.B. course is five years.",
    "The LL.B. is three.",
  ]);
});

test("parseFaqs: every question style", () => {
  const body = `Some lead text.

### Heading question
Answer one.

**Bold question?**
Answer two.

**Inline bold?** Answer three.

Q: Q colon question?
A: Answer four.

Q1. Numbered Q question?
Answer five.

Question 2: Word question?
Answer: Answer six.

1. Numbered list question?
Answer seven.

- Bullet question?
Answer eight.

Plain line question?
Answer nine.`;
  const { lead, faqs } = parseFaqs(body);
  assert.equal(lead, "Some lead text.");
  assert.deepEqual(
    faqs.map((f) => f.question),
    [
      "Heading question",
      "Bold question?",
      "Inline bold?",
      "Q colon question?",
      "Numbered Q question?",
      "Word question?",
      "Numbered list question?",
      "Bullet question?",
      "Plain line question?",
    ]
  );
  assert.deepEqual(
    faqs.map((f) => f.answer),
    ["Answer one.", "Answer two.", "Answer three.", "Answer four.", "Answer five.", "Answer six.", "Answer seven.", "Answer eight.", "Answer nine."]
  );
});

test("FAQ section with no readable questions stays a normal section", () => {
  const a = splitArticle("## FAQs\n\nNothing to see here.");
  assert.equal(a.faqs.length, 0);
  assert.equal(a.sections.length, 1);
  assert.equal(a.sections[0].id, "faqs");
});

test("mergeFaqs de-duplicates by normalised question, content first", () => {
  const merged = mergeFaqs([{ question: "Is it free?", answer: "Yes." }], [{ question: "is it FREE", answer: "No." }, { question: "Other?", answer: "x" }]);
  assert.deepEqual(merged, [
    { question: "Is it free?", answer: "Yes." },
    { question: "Other?", answer: "x" },
  ]);
});

test("duplicate heading ids get -2, -3", () => {
  const a = splitArticle("## Fees\nA\n\n## Fees\nB\n\n### Fees\nC");
  assert.deepEqual(a.sections.map((s) => s.id), ["fees", "fees-2"]);
  const h3 = a.sections[1].blocks.find((b) => b.type === "h3");
  assert.equal(h3 && "id" in h3 ? h3.id : "", "fees-3");
});

test("headings inside code fences are ignored", () => {
  const a = splitArticle("Intro\n\n```\n## Not a heading\n```\n\n## Real");
  assert.deepEqual(a.sections.map((s) => s.title), ["Real"]);
  assert.equal(a.introBlocks.find((b) => b.type === "code")?.type, "code");
});

test("tables: startsTable / readTable", () => {
  const lines = ["| a | b |", "|---|---|", "| 1 | 2 |", "", "after"];
  assert.equal(startsTable(lines, 0), true);
  assert.equal(startsTable(["text", "---"], 0), false);
  assert.deepEqual(readTable(lines, 0), { headers: ["a", "b"], rows: [["1", "2"]], next: 3 });
});

test("inline: bold, italic, code, safe links only", () => {
  const nodes = parseInline("**b** *i* `c` [ok](https://x.com) [bad](javascript:alert(1)) [rel](/x)");
  const types = nodes.filter((n) => n.t !== "text").map((n) => n.t);
  assert.deepEqual(types, ["b", "i", "code", "a", "a"]);
  assert.ok(nodes.some((n) => n.t === "text" && n.v.includes("bad")));
});

test("parseBlocks: lists with ) numbering, hr variants, unsafe image dropped", () => {
  const blocks = parseBlocks("1) one\n2) two\n\n***\n\n![x](javascript:x)\n\n![ok](https://a.com/i.png)");
  assert.deepEqual(blocks.map((b) => b.type), ["ol", "hr", "img"]);
});

test("slugifyHeading and stripMarkdown", () => {
  assert.equal(slugifyHeading("**Fees** & Scholarships"), "fees-and-scholarships");
  assert.equal(stripMarkdown("## Title\n\n- **bold** [link](https://x.com) `code`"), "Title\n\nbold link code");
});
