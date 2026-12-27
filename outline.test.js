const assert = require("assert");
const { blocksToSlideOutline } = require("./outline.js");
const tree = [
  { content: "# Quarterly review", children: [
    { content: "Revenue **grew** 12%", children: [{ content: "Driven by [[Enterprise]]" }] },
    { content: "Churn flat" } ] },
  { content: "## Next steps", children: [{ content: "Ship v2" }] },
  { content: "", children: [] },
];
const out = blocksToSlideOutline(tree, "Q review");
assert.strictEqual(out,
  "Slide 1: Quarterly review\n- Revenue grew 12%\n  - Driven by Enterprise\n- Churn flat\n\nSlide 2: Next steps\n- Ship v2");
assert.strictEqual(blocksToSlideOutline([], "x"), "");
assert.strictEqual(blocksToSlideOutline([{content:"Loose note"}], "Page"),
  "Slide 1: Page\n- Loose note");
console.log("all tests passed");
