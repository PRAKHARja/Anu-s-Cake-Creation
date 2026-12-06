# Anu's Cake and Creation — Cake Catalog & Website

A static cake catalog website and matching printable A4 PDF catalog, ready for GitHub Pages.

## Project Structure

- `index.html` — Customer-facing cake catalog website (category filter, search, lightbox preview, WhatsApp order links).
- `catalog-pdf.html` — Print-ready A4 PDF catalog generated from the exact same data.
- `data/catalog.js` — Single configuration file containing bakery details, flavors, and cake designs + prices.
- `images/cakes/` — Folder for your own cake design photos.
- `images/brand/` — Folder for your bakery logo.

## Updating With Your Own Cakes

1. Drop your cake photos into `images/cakes/`.
2. Drop your logo (optional) into `images/brand/`.
3. Update `data/catalog.js` with your bakery contact details, cake names, photo paths, weights, and prices.
4. Export `catalog-pdf.html` as a PDF (or generate `Anus-Cake-Catalog.pdf` directly) and update `bakery.pdfFile` in `data/catalog.js`.

## Hosting on GitHub Pages

1. Push this folder to the `main` branch:
   ```bash
   git remote add origin https://github.com/PRAKHARja/Anu-s-Cake-Creation.git
   git branch -M main
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
