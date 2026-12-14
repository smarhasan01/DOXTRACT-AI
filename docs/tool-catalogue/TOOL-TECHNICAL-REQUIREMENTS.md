# Tool Technical Requirements

## Processing Architecture Classification

### 1. Local / Server-Side Node.js (`pdf-lib`, `mammoth`, `exceljs`, `docx`, `sharp`)
- **Tools**: Merge/Split/Rotate/Watermark/Metadata PDF, DOCX-to-TXT/HTML/MD, Excel/CSV conversions, Image resize/crop/compress/format conversion, QR/Barcode generation.
- **Infrastructure**: Runs directly inside the Render Node.js container. Low latency, no external APIs.

### 2. Server-Side Native Binaries (Dockerized on Render)
- **LibreOffice (`soffice --headless`)**: Word to PDF, DOC to DOCX, ODT/ODS/ODP/RTF to PDF, Excel to PDF, PowerPoint to PDF.
- **Ghostscript (`gs`)**: Compress PDF, Strong Compression, PDF to Grayscale, PDF to PDF/A.
- **qpdf**: Protect PDF, Unlock PDF, Repair PDF.
- **Poppler / Tesseract / FFmpeg / Calibre / Puppeteer** (Future Docker layers): PDF to JPG/PNG, OCR PDF, PPT to Video, EPUB/MOBI conversions, URL/HTML to PDF.

### 3. AI API Processing (Google Gemini API)
- **Tools**: All Category F AI Document Intelligence tools, AI Presentation Generator (`PPT-011`), AI Formula Generator/Explainer (`XLS-012`, `XLS-013`), AI Business Report/Contract/Proposal Generators.
- **Security**: Document text treated as untrusted input; prompt-injection preamble enforced; API key kept strictly in backend `.env`.

### 4. Third-Party API / Advanced Infrastructure Dependent
- **Background Remover** (`IMG-014`), **Plagiarism Checker** (`AI-035`), **ID/Passport OCR** (`FRM-007`, `FRM-008`), **E-Signature Email/Audit** (`SIG-001`–`SIG-006`), **Bulk Queue Workers** (Redis + BullMQ).
