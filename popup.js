const DEFAULTS = { fontSize: 24, bold: true };

const fontSizeInput = document.getElementById("fontSize");
const fontSizeValue = document.getElementById("fontSizeValue");
const boldInput = document.getElementById("bold");

chrome.storage.sync.get(DEFAULTS, (settings) => {
  fontSizeInput.value = settings.fontSize;
  fontSizeValue.textContent = settings.fontSize;
  boldInput.checked = settings.bold;
});

fontSizeInput.addEventListener("input", () => {
  fontSizeValue.textContent = fontSizeInput.value;
  chrome.storage.sync.set({ fontSize: Number(fontSizeInput.value) });
});

boldInput.addEventListener("change", () => {
  chrome.storage.sync.set({ bold: boldInput.checked });
});
