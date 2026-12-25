const test = require("node:test");
const assert = require("node:assert/strict");
const { escapeHtml } = require("../escape-html.js");

test("escapes HTML metacharacters and quotes", () => {
  assert.equal(
    escapeHtml(`<img src=x onerror="alert(1)">' &`),
    "&lt;img src=x onerror=&quot;alert(1)&quot;&gt;&#39; &amp;"
  );
});

test("converts nullish values to an empty string", () => {
  assert.equal(escapeHtml(null), "");
  assert.equal(escapeHtml(undefined), "");
});

test("preserves ordinary text", () => {
  assert.equal(escapeHtml("Tata Salt 1kg"), "Tata Salt 1kg");
});
