// PPT Outline for Logseq: slash command + toolbar button.
// Reads the current page block tree and inserts a slide outline block
// (headings -> slides, nested blocks -> indented bullets) at the end.
function main() {
  async function insertOutline() {
    const page = await logseq.Editor.getCurrentPage();
    const blocks = await logseq.Editor.getCurrentPageBlocksTree();
    const outline = blocksToSlideOutline(blocks, page && page.originalName);
    if (!outline) {
      logseq.UI.showMsg("PPT Outline: this page has no text blocks yet.", "warning");
      return;
    }
    const last = blocks[blocks.length - 1];
    await logseq.Editor.insertBlock(last.uuid, "```\n" + outline + "\n```", { sibling: true });
    logseq.UI.showMsg("PPT Outline: slide outline inserted at the end of the page.", "success");
  }
  logseq.Editor.registerSlashCommand("PPT outline", insertOutline);
  logseq.App.registerUIItem("toolbar", {
    key: "ppt-outline",
    template: '<a data-on-click="insertOutline" title="Insert slide outline">PPT</a>',
  });
  logseq.provideModel({ insertOutline });
}
logseq.ready(main).catch(console.error);
