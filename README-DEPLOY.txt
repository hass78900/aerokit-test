AeroKit AI Inspector - GitHub Pages deployment

1. Upload all files and folders from this ZIP to your GitHub Pages repository root.
2. Enable GitHub Pages in repository Settings > Pages (Deploy from a branch).
3. Visit https://YOUR-ACCOUNT.github.io/YOUR-REPO/ai-beta.html
4. Upload an image or use Start camera (HTTPS required). Click Recognize image text.
5. Review extracted text, then Search manual references.

IMPORTANT LIMITATIONS:
- OCR detects visible English text; it DOES NOT perform visual fault/damage recognition.
- For genuine image-based fault detection you must connect a separately hosted vision model/backend; GitHub Pages cannot host a secure AI API key.
- OCR uses Tesseract.js via jsDelivr CDN (network required for initial loading).
- Manual search is local in the browser, using manual-index.json generated from the provided PDFs.
- All 4 source PDFs are included under manuals/ and may contain confidential/proprietary information. DO NOT publish to a public GitHub repository without authorization. Use private authorized hosting or remove the manuals and index. GitHub Pages sites can be publicly accessible even with a private repository.
- This package does not determine aircraft dispatchability or authorize maintenance. Always verify current controlled manuals, effectivity, and approved procedures.
