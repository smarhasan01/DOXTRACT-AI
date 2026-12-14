# Duplicate & Overlapping Tool Analysis

All user-facing tools remain discoverable in the catalogue, while shared backend engines prevent duplicate code.

| Overlapping User-Facing Tools | Shared Backend Engine | Why Separate Entry Points Exist |
|---|---|---|
| **PDF to JPG** & **PDF to PNG** | `pdfRenderService` (Poppler / `pdfjs-dist` + `canvas`) | Users search by target image format (`.jpg` vs `.png`). |
| **JPG to PDF**, **PNG to PDF**, **SVG to PDF**, **HEIC to PDF**, **TIFF to PDF**, **Multiple Images to PDF** | `imageToPdfService` (`sharp` + `pdf-lib`) | Different input format expectations and single vs batch workflows. |
| **Organize PDF**, **Reorder PDF Pages**, **Remove PDF Pages**, **Extract PDF Pages**, **Duplicate PDF Pages**, **Reverse PDF Pages**, **Insert PDF Pages**, **Add Blank Pages** | `pdfPageService` (`pdf-lib`) | iLovePDF/Smallpdf-style focused entry points for specific page operations. |
| **Split PDF**, **Split by Page Range**, **Split PDF by Size** | `pdfSplitService` (`pdf-lib`) | Distinct splitting criteria (manual range vs target file size). |
| **Compress PDF** & **Strong Compression** | `ghostscriptService` (`gs` presets `/ebook` vs `/screen`) | Different quality/size presets exposed as clear user choices. |
| **Word to PDF**, **DOC to DOCX**, **ODT to PDF**, **RTF to PDF**, **Excel to PDF**, **PowerPoint to PDF** | `libreOfficeService` (`soffice --headless`) | Format-specific landing pages sharing one headless conversion worker. |
| **Word to HTML** & **Word to Markdown** | `docxConvertService` (`mammoth`) | Different output formats from the same DOCX AST. |
| **PDF Reader** & **PDF Viewer** | Frontend `pdfjs-dist` viewer component | Reader emphasizes reading mode; Viewer emphasizes quick inspection. |
| **PDF Signature**, **Sign PDF**, **E-Signature Request** | `signatureService` (`pdf-lib` + audit trail) | Self-signing vs multi-party signature request workflow. |
| **Document Merger** & **Merge PDF** | `mergeService` | PDF-only merge vs multi-format merge (DOCX/PDF). |
| **AI Summarizer**, **AI Key Points Extractor**, **AI Q&A Generator**, **AI Quiz Generator**, **AI Flashcard Generator**, **AI Notes Generator** | `aiService` (Gemini API + `DocumentChunk` retrieval) | Distinct prompt templates and UI outputs over the same RAG/chunking pipeline. |
| **Certificate Generator**, **ID Card Generator**, **Business Letter Generator**, **Resume Generator**, **Cover Letter Generator**, **Proposal Generator**, **Meeting Minutes Generator** (in Categories G & I) | `templateGenerationService` (Handlebars/HTML -> `puppeteer` or `docx`) | Listed in both Business and Document Generation for discoverability; backed by one template engine. |
