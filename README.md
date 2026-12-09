# Sefaria Verse Number Enlarger

A tiny Chrome extension that makes the verse numbers on [sefaria.org](https://www.sefaria.org) bigger and bolder, so they're easier to see at a glance.

**Before** (the numbers are small and thin):

![Before: tiny verse numbers](screenshots/before.png)

**After** (installing the extension):

![After: large, bold verse numbers](screenshots/after.jpg)

---

## How to install it (step by step)

This only works in **Google Chrome** (or Edge/Brave, which are built on Chrome). It takes about 2 minutes, and you only have to do it once.

### Step 1 — Download the extension

1. Click this link to download the zip file: **[sefaria-verse-number-enlarger.zip](sefaria-verse-number-enlarger.zip)**
   - On the page that opens, look for a **Download** button (it may be a cloud icon with a down arrow) and click it.
2. Find the downloaded file. It's usually in your **Downloads** folder, named `sefaria-verse-number-enlarger.zip`.
3. **Unzip it**: double-click the file. This creates a new folder called `sefaria-verse-number-enlarger` in the same place (usually your Downloads folder).
   - Keep this folder somewhere you won't delete it by accident — Chrome needs to keep reading the files from this exact folder. Don't delete it after installing, or the extension will stop working.

### Step 2 — Turn on Developer Mode in Chrome

1. Open Chrome.
2. In the address bar at the top, type: `chrome://extensions` and press Enter.
3. In the **top-right corner** of that page, you'll see a toggle switch labeled **Developer mode**. Turn it **on**.

### Step 3 — Load the extension

1. Once Developer mode is on, a few new buttons appear, including one labeled **Load unpacked**. Click it.
2. A file picker window will open. Navigate to and select the `sefaria-verse-number-enlarger` folder you unzipped in Step 1 (select the folder itself, don't open it and select a file inside).
3. Click **Select** (or **Open**).

That's it — the extension is now installed and active!

### Step 4 — Try it out

1. Go to any page on [sefaria.org](https://www.sefaria.org) with a Hebrew/English text, for example [Genesis 1](https://www.sefaria.org/Genesis.1?lang=bi).
2. The verse numbers should already look bigger and bolder, like the "After" picture above.
3. If they still look small, just refresh the page.

---

## Adjusting the size

Click the extension's icon in your Chrome toolbar (top-right, near the address bar — it has a blue "א" icon). If you don't see it there, click the puzzle-piece icon 🧩 next to the address bar first, then find and click "Sefaria Verse Number Enlarger" to pin it.

A small panel like this will appear:

![The extension's settings popup](screenshots/popup.png)

- **Size slider**: drag it to make the numbers bigger or smaller.
- **Bold / darker checkbox**: toggles whether the numbers are bold.

After changing a setting, **refresh any open Sefaria tab** to see the update.

---

## Troubleshooting

- **"Load unpacked" button doesn't appear** — make sure the "Developer mode" toggle (Step 2) is switched on.
- **Chrome shows a warning about the extension** — this is normal and expected for any extension that isn't installed from the official Chrome Web Store. It's safe to proceed; you can inspect every file in this repo yourself since it's all open source.
- **The verse numbers went back to looking small** — this usually means the `sefaria-verse-number-enlarger` folder was moved, renamed, or deleted after installing. Re-do Step 3, pointing at wherever the folder is now.
- **Numbers still aren't changing** — make sure you're on a `sefaria.org` (or `sefaria.org.il`) page, and refresh the tab.

---

## For developers

The source files (`manifest.json`, `content.js`, `popup.html`, `popup.js`) are in this repo's top level and are exactly what's packaged in the zip above. See [INSTALL.md](INSTALL.md) for the developer-oriented version of these install steps.
