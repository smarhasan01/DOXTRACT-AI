# Tool Dependency Matrix

| Dependency | Type | Used By | Current Status in Repo |
|---|---|---|---|
| `pdf-lib` | npm package | Merge, Split, Rotate, Watermark, Page Numbers, Forms | **Installed** |
| `pdf-parse` | npm package | PDF text extraction, PDF-to-Word, AI chunking | **Installed** |
| `mammoth` | npm package | DOCX text/HTML extraction | **Installed** |
| `docx` | npm package | PDF-to-Word output, DOCX generation | **Installed** |
| `@google/generative-ai` | npm package | All AI Document Intelligence & AI Presentation | **Installed** |
| `@supabase/supabase-js` | npm package | Private file storage & signed URLs | **Installed** |
| `libreoffice-writer` (`soffice`) | System Binary | Word-to-PDF, Office-to-PDF | **In `backend/Dockerfile`** |
| `ghostscript` (`gs`) | System Binary | Compress PDF, Grayscale, PDF/A | **In `backend/Dockerfile`** |
| `qpdf` | System Binary | Protect/Unlock/Repair PDF | Planned (add to Dockerfile) |
| `sharp` | npm package | Image resize/crop/compress/convert | Planned (Phase 5) |
| `exceljs` + `papaparse` | npm packages | Excel/CSV tools | Planned (Phase 3) |
| `pptxgenjs` | npm package | AI Presentation Generator, PPT tools | Planned (Phase 4) |
| `puppeteer` | npm package + Chromium | URL/HTML to PDF, Invoice/Resume PDFs | Planned (Phase 7/10) |
| `tesseract.js` / OCR API | npm / External | OCR PDF, Image to Text OCR | Planned (Phase 5) |
| `bullmq` + Redis | Queue Infrastructure | Bulk processing, scheduled jobs | Planned (Phase 10) |
