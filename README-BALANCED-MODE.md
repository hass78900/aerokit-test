# AeroKit AI Inspector — Free Balanced Live Detection

## Deployment to GitHub Pages
1. Upload the ZIP contents to the root of your GitHub Pages repository (or its configured publishing folder).
2. Open `ai-beta.html` via HTTPS, tap **Start camera**, grant permission, then **Start Balanced live detection**.
3. Green outlines are OCR words; blue outlines are *general COCO model* objects. Tap a box to search its label in the manual index.
4. You can toggle text or object recognition to improve performance. You can also upload a still image and use either recognition button.

## Requirements and limits
- No paid API and no server required. The browser downloads Tesseract.js and TensorFlow.js + COCO-SSD (lite_mobilenet_v2) from jsDelivr and associated free model resources on first use. An internet connection is needed, and third-party CDN availability can change. Images are processed on the device; the app code does not upload camera frames to a server.
- Balanced scanning **alternates** OCR and object inference, rather than running both on every frame. Updates may take several seconds on mobile devices; this is not 30fps object tracking.
- COCO-SSD recognizes a limited set of everyday object categories. It is **not** trained to identify aircraft parts, missing fasteners, cracks, corrosion, tyre damage, or airworthiness. Missing boxes are not proof that an item is absent or safe.
- Search uses `manual-index.json` and links to PDF files under `manuals/`. It is text matching, not a maintenance recommendation. Check source revision, aircraft effectivity and approved procedures.

## Confidentiality — IMPORTANT
This archive contains the previously provided manuals and their searchable index, retained for reference links. **DO NOT upload `manuals/` or `manual-index.json` to a public GitHub Pages repository unless you have explicit authorization to publish these proprietary documents.** GitHub Pages content is publicly retrievable. For a public deployment, remove the manuals and index (manual search will then be unavailable), or host a private authorized reference system separately. A private GitHub repository does not automatically make a GitHub Pages site private.

## Validation
JavaScript syntax and archive integrity checked. Actual camera, CDN model loading, detection quality, and GitHub Pages deployment require testing on the target device.
