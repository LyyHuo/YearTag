# Year Tag

A small web page to fill in and print car **Year Tags** on A4 landscape paper
(Khmer / English, several tags per file, QR code, PDF and photo download).

No build step and no server: it is plain HTML, CSS and JavaScript.

## Structure

```
year-tag/
├── index.html      page markup
├── css/
│   └── style.css   all styles (screen + print)
├── js/
│   └── app.js      all logic (form, preview, print, PDF/photo export)
├── img/
│   └── qr-default.jpg   placeholder QR image
└── README.md
```

## Host on GitHub Pages

1. Create a new repository (for example `year-tag`, Public) and upload this whole folder's contents.
2. Open **Settings → Pages**, choose branch `main` and folder `/ (root)`, then **Save**.
3. After about a minute the page is at `https://YOUR-USERNAME.github.io/year-tag/`.

## Notes

- Open it through GitHub Pages or a local server (for example `python3 -m http.server`), not by double-clicking `index.html`.
  Browsers block the PDF/photo export on a page opened straight from disk.
- Tags are saved automatically in the browser (localStorage), on that device only.
- The QR code library and the fonts load from the internet (cdnjs and Google Fonts).
- Printing: use the browser's Print command. Every tag prints on its own A4 landscape page, no margins.
