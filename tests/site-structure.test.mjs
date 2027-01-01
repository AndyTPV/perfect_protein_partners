import test from "node:test";
import assert from "node:assert/strict";
import { pages } from "../lib/pages.js";
import nextConfig from "../next.config.mjs";

test("links from the private walkthrough still reach the resolved topics", () => {
 const targets = Object.entries(pages).flatMap(([page, data]) => data.sections
  .filter(section => section.legacyAnchor)
  .map(section => [page, section.id, section.legacyAnchor]));
 assert.deepEqual(targets, [
  ["seal", "packaging", "ppp-a02"],
  ["testing", "srt", "ppp-a06"],
  ["about", "our-story", "ppp-a08"],
  ["about", "people", "ppp-a09"],
 ]);
});
test("merged page redirects lead to existing section anchors", async () => {
 const redirects = await nextConfig.redirects();
 assert.deepEqual(redirects.map(r => r.source).sort(), ["/opportunities", "/process", "/transparency"]);
 for (const rule of redirects) {
  const [page, anchor] = rule.destination.slice(1).split("#");
  assert.ok(pages[page]?.sections.some(s => s.id === anchor || s.secondary?.id === anchor), rule.destination);
  assert.equal(rule.permanent, true);
 }
 assert.ok(!pages.process && !pages.transparency && !pages.opportunities);
});
test("supporting page section anchors are unique", () => {
 for (const [name, page] of Object.entries(pages)) {
  assert.equal(new Set(page.sections.flatMap(s => [s.id, ...(s.secondary ? [s.secondary.id] : [])])).size, page.sections.length + page.sections.filter(s => s.secondary).length, name);
 }
});

import { categoryExamples } from "../lib/category-example.mjs";

test("three illustrative bars reconcile on the same protein serving claim and category boundary", () => {
  assert.deepEqual(categoryExamples.map(b => b.protein), [20,20,20]);
  assert.deepEqual(categoryExamples.map(b => Number(b.concentration.toFixed(1))), [33.3,25,50]);
  assert.deepEqual(categoryExamples.map(b => b.category), ["Food","Food","Nutraceutical"]);
});
test("packaging and prototype content is grouped without promising availability", () => {
  const packaging = pages.seal.sections.find(s => s.id === "packaging");
  assert.equal(packaging.secondary.id, "product-transparency");
  assert.match(packaging.secondary.paragraphs.join(" "), /not yet available/);
  assert.ok(!pages.seal.sections.some(s => s.id === "product-transparency"));
  assert.match(pages.testing.sections.find(s => s.id === "report-deliverables").paragraphs[0], /It includes/);
});
