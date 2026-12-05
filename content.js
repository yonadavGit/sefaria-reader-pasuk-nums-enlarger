const DEFAULTS = { fontSize: 24, bold: true };
const STYLE_ID = "pasuk-nums-enlarger-style";

// Sefaria renders the verse number at this font-size by default, then
// positions its box with a fixed pixel `top` computed (in React) to match
// that original tiny glyph. Changing font-size directly grows the box
// downward from that stale anchor and drifts out of alignment as it gets
// bigger. transform: scale() enlarges it visually from its center instead,
// without touching layout, so it stays centered on the line at any size.
const BASE_FONT_SIZE = 12;

function buildCss({ fontSize, bold }) {
  const scale = fontSize / BASE_FONT_SIZE;
  return `
    .segmentNumber .segmentNumberInner,
    .linkCount .segmentNumberInner {
      display: inline-block;
      transform: scale(${scale});
      transform-origin: center center;
      font-weight: ${bold ? 700 : 400} !important;
      color: #000 !important;
      opacity: 1 !important;
    }
  `;
}

function ensureStyleEl() {
  let el = document.getElementById(STYLE_ID);
  if (!el) {
    el = document.createElement("style");
    el.id = STYLE_ID;
    (document.head || document.documentElement).appendChild(el);
  }
  return el;
}

function apply(settings) {
  ensureStyleEl().textContent = buildCss(settings);
}

chrome.storage.sync.get(DEFAULTS, (settings) => apply(settings));

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "sync") return;
  chrome.storage.sync.get(DEFAULTS, (settings) => apply(settings));
});

// The style tag can be appended before <head> exists at document_start; make sure it ends up in <head> once available.
if (!document.head) {
  document.addEventListener("DOMContentLoaded", () => {
    chrome.storage.sync.get(DEFAULTS, (settings) => apply(settings));
  });
}
