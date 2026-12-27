# PPT Outline for Logseq

Turn the current Logseq page into a plain-text slide outline, ready to paste
into any presentation tool.

- Heading blocks (`#`, `##`, ... or Logseq's heading property) start a new slide.
- Nested blocks become indented bullets under that slide.
- `[[page links]]` and `**bold**` markup are flattened to plain text.

## Use

1. Open the page you want to present.
2. Run the slash command **PPT outline** (or click the **PPT** toolbar button).
3. A code block with the slide outline is inserted at the end of the page.
   Copy it wherever you build your deck.

Example output:

```
Slide 1: Quarterly review
- Revenue grew 12%
  - Driven by Enterprise
- Churn flat

Slide 2: Next steps
- Ship v2
```

![Illustration of the conversion: Logseq blocks on the left, slide outline on the right](screenshot.png)

## Why

Outlines usually start as notes. If you want the next step — turning an
outline into an actual deck in the browser — see
[text to PPT](https://aippt.org/text-to-ppt) by AIPPT.org (the author's tool;
the plugin itself works fully offline inside Logseq and sends nothing anywhere).

## Development

`outline.js` holds the pure conversion logic; `node outline.test.js` runs its
tests. `main.js` wires it to the Logseq plugin API.

MIT license. Author: Jimmy.
