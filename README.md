# Saahil Islam — Portfolio

A lightweight HTML, CSS, and JavaScript portfolio. No build step or runtime dependencies.

## Local preview

From the parent directory (`portfolio`), run:

```powershell
python -m http.server 8000
```

Open <http://localhost:8000/saahil-portfolio/>. Stop the server with Ctrl+C.
To test the exact deployment subdirectory, use the validation server described in `../review/validation.md`.

## GitHub Pages

The intended repository is `saahilislam/portfolio`, served at
<https://saahilislam.github.io/portfolio/>.
Copy the **contents** of this folder to that repository's publishing root.
In Settings → Pages, select the intended branch and `/ (root)` (or the configured publishing folder).
All local asset, stylesheet, script, and paper links are relative so they work under `/portfolio/`.
No deployment, commit, or push is performed by editing these files.

## Content and assets

- Edit content in `index.html`, design tokens in `styles.css`, and theme behavior in `script.js`.
- Keep research illustrations uncropped; project images use `object-fit: contain`.
- The CLASP illustration is conceptual. Its project card and preprint entry link to the public arXiv manuscript; no confidential review venue is disclosed.
- Existing scientific papers remain downloadable from `assets/papers/`.
- No public CV links remain. **`assets/Saahil_Islam_CV.pdf` is still included**: deploying this folder leaves that PDF reachable by direct URL. Removing the link does not remove access. The file has intentionally not been deleted.
- Professional experience: FAU AI Researcher from October 2025; Siemens Healthineers from May 2022 to September 2025. Ongoing PhD candidature from May 2022 is listed separately under Education.
