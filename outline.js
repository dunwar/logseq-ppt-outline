// Convert a Logseq block tree into a plain-text slide outline.
// Heading blocks (markdown #..###### or Logseq heading property) start a new
// slide; other blocks become bullets under the current slide.
function blockText(block) {
  return (block && typeof block.content === "string" ? block.content : "").trim();
}
function headingLevel(block) {
  const props = (block && block.properties) || {};
  if (props.heading) return Math.min(6, Math.max(1, parseInt(props.heading, 10) || 1));
  const m = blockText(block).match(/^(#{1,6})\s+/);
  return m ? m[1].length : 0;
}
function cleanText(block) {
  return blockText(block)
    .replace(/^#{1,6}\s+/, "")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}
function blocksToSlideOutline(blocks, pageTitle) {
  const slides = [];
  let current = null;
  let baseDepth = 0;
  const ensureSlide = (title) => {
    current = { title: title || "Untitled slide", bullets: [] };
    slides.push(current);
    return current;
  };
  const walk = (list, depth) => {
    for (const block of list || []) {
      const text = cleanText(block);
      const level = headingLevel(block);
      if (level > 0 && text) {
        ensureSlide(text);
        baseDepth = depth;
      } else if (text) {
        if (!current) ensureSlide(pageTitle || "Outline");
        current.bullets.push("  ".repeat(Math.min(Math.max(depth - baseDepth - 1, 0), 3)) + "- " + text);
      }
      if (block.children && block.children.length) walk(block.children, depth + 1);
    }
  };
  walk(blocks, 0);
  if (!slides.length) return "";
  return slides
    .map((s, i) => ["Slide " + (i + 1) + ": " + s.title].concat(s.bullets).join("\n"))
    .join("\n\n");
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { blocksToSlideOutline, cleanText, headingLevel };
}
