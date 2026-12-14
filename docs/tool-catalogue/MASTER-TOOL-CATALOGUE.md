# Doxtract AI — Master Tool Catalogue

Every tool across all 15 categories (A–O) is listed below with its unique ID, backend engine, AI requirement, pricing tier, priority, and current implementation status.

Legend for **Status**:
- `Implemented`: Working in codebase (`doxtract-ai/backend` & `frontend`)
- `Planned`: Scheduled in `DEVELOPMENT-ROADMAP.md`

---

## Category A: PDF Tools (93 Tools)
| ID | Tool Name | Input | Output | Backend Tech | AI | Tier | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| `PDF-001` | Organize PDF | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-002` | Merge PDF | PDF[] | PDF | `pdf-lib` | No | Free | P1 | Implemented |
| `PDF-003` | Split PDF | PDF | PDF | `pdf-lib` | No | Free | P1 | Implemented |
| `PDF-004` | Remove PDF Pages | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-005` | Extract PDF Pages | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-006` | Rotate PDF | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-007` | Reorder PDF Pages | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-008` | Insert PDF Pages | PDF[] | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-009` | Duplicate PDF Pages | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-010` | Add Blank Pages | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-011` | Remove Blank Pages | PDF | PDF | `pdf-lib` + `pdf-parse` | No | Freemium | P1 | Planned |
| `PDF-012` | Reverse PDF Pages | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-013` | Split by Page Range | PDF | PDF[] | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-014` | Split PDF by Size | PDF | PDF[] | `pdf-lib` | No | Freemium | P1 | Planned |
| `PDF-015` | Compress PDF | PDF | PDF | Ghostscript (`gs`) | No | Free | P1 | Implemented |
| `PDF-016` | Strong Compression | PDF | PDF | Ghostscript (`gs`) | No | Premium | P1 | Planned |
| `PDF-017` | Repair PDF | PDF | PDF | `qpdf` / Ghostscript | No | Freemium | P1 | Planned |
| `PDF-018` | OCR PDF | PDF | PDF | Tesseract / OCR API | No | Premium | P5 | Planned |
| `PDF-019` | Remove Metadata | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-020` | PDF to Grayscale | PDF | PDF | Ghostscript (`gs`) | No | Free | P1 | Planned |
| `PDF-021` | Flatten PDF | PDF | PDF | `pdf-lib` / `gs` | No | Free | P1 | Planned |
| `PDF-022` | PDF Page Size | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-023` | PDF to PDF/A | PDF | PDF/A | Ghostscript (`gs`) | No | Premium | P10 | Planned |
| `PDF-024` | PDF/A Validator | PDF | JSON/Report | `verapdf` / `gs` | No | Premium | P10 | Planned |
| `PDF-025` | PDF Accessibility Checker | PDF | JSON/Report | `pdf-parse` + rules | No | Premium | P10 | Planned |
| `PDF-026` | PDF/UA Validator | PDF | JSON/Report | `verapdf` | No | Premium | P10 | Planned |
| `PDF-027` | PDF to Word | PDF | DOCX | `pdf-parse` + `docx` | No | Free | P1 | Implemented |
| `PDF-028` | PDF to Excel | PDF | XLSX | `pdf-parse` + `exceljs` | No | Freemium | P3 | Planned |
| `PDF-029` | PDF to PowerPoint | PDF | PPTX | `pdfjs` + `pptxgenjs` | No | Premium | P4 | Planned |
| `PDF-030` | PDF to JPG | PDF | JPG[] | Poppler / `pdfjs` | No | Free | P5 | Planned |
| `PDF-031` | PDF to PNG | PDF | PNG[] | Poppler / `pdfjs` | No | Free | P5 | Planned |
| `PDF-032` | PDF to Text | PDF | TXT | `pdf-parse` | No | Free | P1 | Planned |
| `PDF-033` | PDF to HTML | PDF | HTML | `pdfjs` / Poppler | No | Free | P1 | Planned |
| `PDF-034` | PDF to Markdown | PDF | MD | `pdf-parse` | No | Free | P1 | Planned |
| `PDF-035` | Extract Images from PDF | PDF | JPG/PNG[] | `pdfjs` / `pdfimages` | No | Freemium | P5 | Planned |
| `PDF-036` | Edit PDF | PDF | PDF | `pdf-lib` + Canvas UI | No | Freemium | P1 | Planned |
| `PDF-037` | PDF Annotator | PDF | PDF | `pdf-lib` + Canvas UI | No | Free | P1 | Planned |
| `PDF-038` | Crop PDF | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-039` | Add Page Numbers | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-040` | Watermark PDF | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-041` | Add Header and Footer | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-042` | Add Shapes | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-043` | Highlight PDF | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-044` | PDF Form Filler | PDF | PDF | `pdf-lib` | No | Free | P7 | Planned |
| `PDF-045` | Create PDF Forms | PDF | PDF | `pdf-lib` | No | Premium | P7 | Planned |
| `PDF-046` | PDF Reader | PDF | View | `pdfjs-dist` | No | Free | P1 | Planned |
| `PDF-047` | PDF Viewer | PDF | View | `pdfjs-dist` | No | Free | P1 | Planned |
| `PDF-048` | PDF Signature | PDF | PDF | `pdf-lib` | No | Freemium | P8 | Planned |
| `PDF-049` | Stamp PDF | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-050` | Redact PDF | PDF | PDF | `pdf-lib` / `gs` | No | Premium | P10 | Planned |
| `PDF-051` | Protect PDF | PDF | PDF | `qpdf` | No | Free | P1 | Planned |
| `PDF-052` | Unlock PDF | PDF | PDF | `qpdf` | No | Free | P1 | Planned |
| `PDF-053` | Sign PDF | PDF | PDF | `pdf-lib` | No | Freemium | P8 | Planned |
| `PDF-054` | Request Signature | PDF | Workflow | `pdf-lib` + Email | No | Premium | P8 | Planned |
| `PDF-055` | Digital Signature Verifier | PDF | JSON/Report | `node-forge` / `pdf-lib` | No | Premium | P8 | Planned |
| `PDF-056` | PDF Security Check | PDF | JSON/Report | `qpdf` + `pdf-lib` | No | Free | P10 | Planned |
| `PDF-057` | PDF Metadata Editor | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-058` | PDF Metadata Viewer | PDF | JSON | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-059` | PDF Font Extractor | PDF | JSON | `pdfjs-dist` | No | Freemium | P10 | Planned |
| `PDF-060` | PDF Link Extractor | PDF | JSON/CSV | `pdfjs-dist` | No | Free | P10 | Planned |
| `PDF-061` | PDF Bookmark Manager | PDF | PDF | `pdf-lib` | No | Free | P1 | Planned |
| `PDF-062` | PDF Table Extractor | PDF | CSV/XLSX | `pdfjs` / AI | Opt | Freemium | P3 | Planned |
| `PDF-063` | PDF Barcode Reader | PDF | JSON | `zxing` + `pdfjs` | No | Freemium | P10 | Planned |
| `PDF-064` | PDF Page Size Analyzer | PDF | JSON | `pdf-lib` | No | Free | P10 | Planned |
| `PDF-065` | PDF Color Analyzer | PDF | JSON | Ghostscript (`gs`) | No | Freemium | P10 | Planned |
| `PDF-066` | PDF Page Overflow Checker | PDF | JSON | `pdfjs-dist` | No | Freemium | P10 | Planned |
| `PDF-067` | PDF Broken Link Checker | PDF | JSON | `pdfjs` + `fetch` | No | Freemium | P10 | Planned |
| `PDF-068` | PDF Font Embedding Checker | PDF | JSON | `pdfjs-dist` | No | Freemium | P10 | Planned |
| `PDF-069` | PDF Compliance Checker | PDF | JSON | `verapdf` / `gs` | No | Premium | P10 | Planned |
| `PDF-070` | PDF Accessibility Fixer | PDF | PDF | `pdf-lib` + AI | Opt | Premium | P10 | Planned |
| `PDF-071` | PDF to EPUB | PDF | EPUB | Calibre / `epub-gen` | No | Freemium | P9 | Planned |
| `PDF-072` | URL to PDF | URL | PDF | Puppeteer | No | Free | P10 | Planned |
| `PDF-073` | Website Screenshot to PDF | URL | PDF | Puppeteer | No | Free | P10 | Planned |
| `PDF-074` | Scan to PDF | Image[] | PDF | `sharp` + `pdf-lib` | No | Free | P5 | Planned |
| `PDF-075` | EPUB to PDF | EPUB | PDF | Calibre | No | Free | P9 | Planned |
| `PDF-076` | MOBI to PDF | MOBI | PDF | Calibre | No | Free | P9 | Planned |
| `PDF-077` | HWP to PDF | HWP | PDF | LibreOffice / `hwp` | No | Freemium | P10 | Planned |
| `PDF-078` | Pages to PDF | PAGES | PDF | LibreOffice / Cloud | No | Freemium | P10 | Planned |
| `PDF-079` | ODT to PDF | ODT | PDF | LibreOffice | No | Free | P2 | Planned |
| `PDF-080` | ODS to PDF | ODS | PDF | LibreOffice | No | Free | P3 | Planned |
| `PDF-081` | ODP to PDF | ODP | PDF | LibreOffice | No | Free | P4 | Planned |
| `PDF-082` | RTF to PDF | RTF | PDF | LibreOffice | No | Free | P2 | Planned |
| `PDF-083` | TXT to PDF | TXT | PDF | `pdf-lib` | No | Free | P10 | Planned |
| `PDF-084` | CSV to PDF | CSV | PDF | `papaparse` + `pdf-lib` | No | Free | P3 | Planned |
| `PDF-085` | HTML to PDF | HTML | PDF | Puppeteer | No | Free | P10 | Planned |
| `PDF-086` | XML to PDF | XML | PDF | `pdf-lib` | No | Free | P10 | Planned |
| `PDF-087` | JSON to PDF | JSON | PDF | `pdf-lib` | No | Free | P10 | Planned |
| `PDF-088` | ZIP to PDF | ZIP | PDF | `adm-zip` + `pdf-lib` | No | Freemium | P10 | Planned |
| `PDF-089` | JPG to PDF | JPG[] | PDF | `pdf-lib` | No | Free | P5 | Planned |
| `PDF-090` | PNG to PDF | PNG[] | PDF | `pdf-lib` | No | Free | P5 | Planned |
| `PDF-091` | SVG to PDF | SVG | PDF | `sharp` + `pdf-lib` | No | Free | P5 | Planned |
| `PDF-092` | HEIC to PDF | HEIC | PDF | `heic-convert` + `pdf-lib` | No | Freemium | P5 | Planned |
| `PDF-093` | TIFF to PDF | TIFF | PDF | `sharp` + `pdf-lib` | No | Free | P5 | Planned |

---

## Category B: Word & Document Tools (16 Tools)
| ID | Tool Name | Input | Output | Backend Tech | AI | Tier | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| `DOC-001` | Word to PDF | DOCX | PDF | LibreOffice (`soffice`) | No | Free | P1 | Implemented |
| `DOC-002` | PDF to Word | PDF | DOCX | `pdf-parse` + `docx` | No | Free | P1 | Implemented |
| `DOC-003` | DOC to DOCX | DOC | DOCX | LibreOffice (`soffice`) | No | Free | P2 | Planned |
| `DOC-004` | DOCX to TXT | DOCX | TXT | `mammoth` | No | Free | P2 | Planned |
| `DOC-005` | DOCX Viewer | DOCX | View | `mammoth` (HTML) | No | Free | P2 | Planned |
| `DOC-006` | DOCX Preview | DOCX | View | `mammoth` (HTML) | No | Free | P2 | Planned |
| `DOC-007` | Word Text Extractor | DOCX | TXT/JSON | `mammoth` | No | Free | P2 | Planned |
| `DOC-008` | Word to HTML | DOCX | HTML | `mammoth` | No | Free | P2 | Planned |
| `DOC-009` | Word to Markdown | DOCX | MD | `mammoth` + `turndown` | No | Free | P2 | Planned |
| `DOC-010` | Document Merger | DOCX/PDF[] | DOCX/PDF | `docx` / `pdf-lib` | No | Freemium | P2 | Planned |
| `DOC-011` | Document Splitter | DOCX | DOCX[] | `docx` / `jszip` | No | Freemium | P2 | Planned |
| `DOC-012` | Document Compare | DOCX/PDF[2] | Report | `diff` + `mammoth` | Opt | Premium | P2 | Planned |
| `DOC-013` | Document Metadata Editor | DOCX | DOCX | `jszip` (XML) | No | Free | P2 | Planned |
| `DOC-014` | HTML to Word | HTML | DOCX | `html-to-docx` | No | Free | P2 | Planned |
| `DOC-015` | Word Document Generator | JSON/Prompt | DOCX | `docx` | Opt | Freemium | P2 | Planned |
| `DOC-016` | Document Template Builder | JSON | DOCX/PDF | Handlebars + `docx` | No | Premium | P7 | Planned |

---

## Category C: Excel & Spreadsheet Tools (24 Tools)
| ID | Tool Name | Input | Output | Backend Tech | AI | Tier | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| `XLS-001` | Excel to PDF | XLSX/XLS | PDF | LibreOffice (`soffice`) | No | Free | P3 | Planned |
| `XLS-002` | PDF to Excel | PDF | XLSX | `pdf-parse` + `exceljs` | No | Freemium | P3 | Planned |
| `XLS-003` | CSV to Excel | CSV | XLSX | `papaparse` + `exceljs` | No | Free | P3 | Planned |
| `XLS-004` | Excel to CSV | XLSX | CSV | `exceljs` | No | Free | P3 | Planned |
| `XLS-005` | Excel to JSON | XLSX | JSON | `exceljs` | No | Free | P3 | Planned |
| `XLS-006` | JSON to Excel | JSON | XLSX | `exceljs` | No | Free | P3 | Planned |
| `XLS-007` | Excel Viewer | XLSX | View | `exceljs` / SheetJS | No | Free | P3 | Planned |
| `XLS-008` | Spreadsheet Preview | XLSX/CSV | View | `exceljs` | No | Free | P3 | Planned |
| `XLS-009` | Excel Sheet Manager | XLSX | XLSX | `exceljs` | No | Freemium | P3 | Planned |
| `XLS-010` | Excel Data Extractor | XLSX | JSON/CSV | `exceljs` | No | Freemium | P3 | Planned |
| `XLS-011` | Excel Data Cleaner | XLSX | XLSX | `exceljs` | No | Freemium | P3 | Planned |
| `XLS-012` | AI Formula Generator | Prompt | Formula | Gemini API | Yes | Freemium | P3 | Planned |
| `XLS-013` | AI Formula Explainer | Formula | Text | Gemini API | Yes | Freemium | P3 | Planned |
| `XLS-014` | AI Data Analysis | XLSX/CSV | Report | `exceljs` + Gemini API | Yes | Premium | P3 | Planned |
| `XLS-015` | AI Chart Generator | XLSX/CSV | PNG/SVG | `chart.js` + Gemini | Yes | Premium | P3 | Planned |
| `XLS-016` | AI Report Generator | XLSX/CSV | PDF/DOCX | `exceljs` + Gemini | Yes | Premium | P3 | Planned |
| `XLS-017` | Excel Merge | XLSX[] | XLSX | `exceljs` | No | Free | P3 | Planned |
| `XLS-018` | Excel Split | XLSX | XLSX[] | `exceljs` | No | Free | P3 | Planned |
| `XLS-019` | Remove Duplicates | XLSX/CSV | XLSX/CSV | `exceljs` | No | Free | P3 | Planned |
| `XLS-020` | Excel to PDF Batch | XLSX[] | PDF[] | LibreOffice | No | Premium | P3 | Planned |
| `XLS-021` | Table to Excel | HTML/PDF | XLSX | `cheerio` + `exceljs` | No | Freemium | P3 | Planned |
| `XLS-022` | Table to CSV | HTML/PDF | CSV | `cheerio` + `papaparse` | No | Free | P3 | Planned |
| `XLS-023` | CSV Viewer | CSV | View | `papaparse` | No | Free | P3 | Planned |
| `XLS-024` | CSV Cleaner | CSV | CSV | `papaparse` | No | Free | P3 | Planned |
| `XLS-025` | CSV to JSON | CSV | JSON | `papaparse` | No | Free | P3 | Planned |

---

## Category D: PowerPoint Tools (12 Tools)
| ID | Tool Name | Input | Output | Backend Tech | AI | Tier | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| `PPT-001` | PowerPoint to PDF | PPTX/PPT | PDF | LibreOffice (`soffice`) | No | Free | P4 | Planned |
| `PPT-002` | PDF to PowerPoint | PDF | PPTX | `pdfjs` + `pptxgenjs` | No | Premium | P4 | Planned |
| `PPT-003` | PPT Viewer | PPTX | View | LibreOffice + `pdfjs` | No | Free | P4 | Planned |
| `PPT-004` | PPTX to Images | PPTX | PNG/JPG[] | LibreOffice + Poppler | No | Freemium | P4 | Planned |
| `PPT-005` | Images to PPT | Image[] | PPTX | `pptxgenjs` | No | Free | P4 | Planned |
| `PPT-006` | PPT Preview | PPTX | View | LibreOffice + `pdfjs` | No | Free | P4 | Planned |
| `PPT-007` | PPT Merge | PPTX[] | PPTX | `pptxgenjs` / `jszip` | No | Freemium | P4 | Planned |
| `PPT-008` | PPT Split | PPTX | PPTX[] | `jszip` | No | Freemium | P4 | Planned |
| `PPT-009` | PPT Text Extractor | PPTX | TXT/JSON | `jszip` (XML) | No | Free | P4 | Planned |
| `PPT-010` | PPT to Video | PPTX | MP4 | LibreOffice + `ffmpeg` | No | Premium | P4 | Planned |
| `PPT-011` | AI Presentation Generator | Topic/Prompt | PPTX/PDF | Gemini API + `pptxgenjs` | Yes | Freemium | P4 | Planned |
| `PPT-012` | AI Presentation Designer | PPTX/Outline | PPTX | Gemini API + `pptxgenjs` | Yes | Premium | P4 | Planned |

---

## Category E: Image Tools (29 Tools)
| ID | Tool Name | Input | Output | Backend Tech | AI | Tier | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| `IMG-001` | JPG to PDF | JPG[] | PDF | `pdf-lib` | No | Free | P5 | Planned |
| `IMG-002` | PNG to PDF | PNG[] | PDF | `pdf-lib` | No | Free | P5 | Planned |
| `IMG-003` | PDF to JPG | PDF | JPG[] | Poppler / `pdfjs` | No | Free | P5 | Planned |
| `IMG-004` | PDF to PNG | PDF | PNG[] | Poppler / `pdfjs` | No | Free | P5 | Planned |
| `IMG-005` | Image Compressor | JPG/PNG/WebP | Image | `sharp` | No | Free | P5 | Planned |
| `IMG-006` | Image Resizer | Image | Image | `sharp` | No | Free | P5 | Planned |
| `IMG-007` | Image Cropper | Image | Image | `sharp` | No | Free | P5 | Planned |
| `IMG-008` | Image Converter | Image | Image | `sharp` | No | Free | P5 | Planned |
| `IMG-009` | JPG to PNG | JPG | PNG | `sharp` | No | Free | P5 | Planned |
| `IMG-010` | PNG to JPG | PNG | JPG | `sharp` | No | Free | P5 | Planned |
| `IMG-011` | WebP to JPG | WebP | JPG | `sharp` | No | Free | P5 | Planned |
| `IMG-012` | JPG to WebP | JPG | WebP | `sharp` | No | Free | P5 | Planned |
| `IMG-013` | Image Upscaler | Image | Image | `sharp` / AI API | Opt | Premium | P5 | Planned |
| `IMG-014` | Background Remover | Image | PNG | `rembg` / RemoveBG API | Yes | Premium | P5 | Planned |
| `IMG-015` | Image Enhancer | Image | Image | `sharp` | No | Freemium | P5 | Planned |
| `IMG-016` | Image to Text OCR | Image | TXT | Tesseract / Vision API | Opt | Freemium | P5 | Planned |
| `IMG-017` | Multiple Images to PDF | Image[] | PDF | `sharp` + `pdf-lib` | No | Free | P5 | Planned |
| `IMG-018` | Extract Images from PDF | PDF | Image[] | `pdfjs` / `pdfimages` | No | Freemium | P5 | Planned |
| `IMG-019` | Deskew Image | Image | Image | OpenCV / `sharp` | No | Freemium | P5 | Planned |
| `IMG-020` | Remove Scan Noise | Image | Image | OpenCV / `sharp` | No | Freemium | P5 | Planned |
| `IMG-021` | Document Background Remover | Image | Image | OpenCV / `sharp` | No | Freemium | P5 | Planned |
| `IMG-022` | Image Perspective Correction | Image | Image | OpenCV | No | Freemium | P5 | Planned |
| `IMG-023` | Multi-page TIFF to PDF | TIFF | PDF | `sharp` + `pdf-lib` | No | Free | P5 | Planned |
| `IMG-024` | TIFF to JPG | TIFF | JPG[] | `sharp` | No | Free | P5 | Planned |
| `IMG-025` | HEIC to PDF | HEIC | PDF | `heic-convert` + `pdf-lib` | No | Freemium | P5 | Planned |
| `IMG-026` | SVG to PDF | SVG | PDF | `sharp` + `pdf-lib` | No | Free | P5 | Planned |
| `IMG-027` | Image DPI Changer | Image | Image | `sharp` | No | Free | P5 | Planned |
| `IMG-028` | Image Metadata Viewer | Image | JSON | `sharp` / `exifr` | No | Free | P5 | Planned |
| `IMG-029` | Batch Image Processor | Image[] | Image[] | `sharp` | No | Premium | P5 | Planned |

---

## Category F: AI Document Intelligence (35 Tools)
| ID | Tool Name | Input | Output | Backend Tech | AI | Tier | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| `AI-001` | AI Document Assistant | PDF/DOCX | Chat/Insights | Gemini API + Chunks | Yes | Freemium | P1 | Implemented |
| `AI-002` | Chat with PDF | PDF/DOCX | Chat | Gemini API + Chunks | Yes | Freemium | P1 | Implemented |
| `AI-003` | AI Summarizer | PDF/DOCX | Summary | Gemini API + Chunks | Yes | Freemium | P1 | Implemented |
| `AI-004` | AI Key Points Extractor | PDF/DOCX | Key Points | Gemini API + Chunks | Yes | Freemium | P1 | Implemented |
| `AI-005` | AI Q&A Generator | PDF/DOCX | Q&A | Gemini API | Yes | Freemium | P6 | Planned |
| `AI-006` | AI Quiz Generator | PDF/DOCX | Quiz JSON | Gemini API | Yes | Freemium | P6 | Planned |
| `AI-007` | AI Flashcard Generator | PDF/DOCX | Flashcards | Gemini API | Yes | Freemium | P6 | Planned |
| `AI-008` | AI Notes Generator | PDF/DOCX | Markdown | Gemini API | Yes | Freemium | P6 | Planned |
| `AI-009` | AI Translator | PDF/DOCX/Text | Text/DOCX | Gemini API | Yes | Freemium | P6 | Planned |
| `AI-010` | AI Document Comparison | Doc[2] | Report | Gemini API | Yes | Premium | P6 | Planned |
| `AI-011` | AI Information Extractor | PDF/DOCX | JSON | Gemini API | Yes | Freemium | P1 | Implemented |
| `AI-012` | AI Table Extractor | PDF/Image | CSV/JSON | Gemini API | Yes | Premium | P6 | Planned |
| `AI-013` | AI Report Generator | Docs/Data | DOCX/PDF | Gemini API + `docx` | Yes | Premium | P6 | Planned |
| `AI-014` | AI Email Writer | Prompt/Doc | Text | Gemini API | Yes | Freemium | P6 | Planned |
| `AI-015` | AI Letter Writer | Prompt/Doc | Text/DOCX | Gemini API | Yes | Freemium | P6 | Planned |
| `AI-016` | AI Research Assistant | Docs[] | Insights | Gemini API | Yes | Premium | P6 | Planned |
| `AI-017` | AI Grammar Checker | Text/DOCX | Corrections | Gemini API | Yes | Free | P6 | Planned |
| `AI-018` | AI Paraphraser | Text | Text | Gemini API | Yes | Freemium | P6 | Planned |
| `AI-019` | AI Text Rewriter | Text | Text | Gemini API | Yes | Freemium | P6 | Planned |
| `AI-020` | AI Citation Generator | URL/PDF/Text | BibTeX/APA | Gemini API | Yes | Free | P6 | Planned |
| `AI-021` | AI Resume Analyzer | PDF/DOCX | Score/Tips | Gemini API | Yes | Freemium | P6 | Planned |
| `AI-022` | AI Cover Letter Generator | Resume+JD | Text/DOCX | Gemini API | Yes | Freemium | P6 | Planned |
| `AI-023` | AI Contract Analyzer | PDF/DOCX | Report | Gemini API | Yes | Premium | P6 | Planned |
| `AI-024` | AI Invoice Extractor | PDF/Image | JSON/XLSX | Gemini API | Yes | Premium | P6 | Planned |
| `AI-025` | AI Document Classifier | PDF/DOCX | Category | Gemini API | Yes | Freemium | P6 | Planned |
| `AI-026` | AI Contract Review | PDF/DOCX | Redlines | Gemini API | Yes | Premium | P6 | Planned |
| `AI-027` | AI Risk Detection | PDF/DOCX | Risk List | Gemini API | Yes | Premium | P6 | Planned |
| `AI-028` | AI Data Validation | JSON/CSV/Doc | Report | Gemini API | Yes | Premium | P6 | Planned |
| `AI-029` | AI Document Search | Docs[] | Matches | MongoDB + Gemini | Yes | Freemium | P6 | Planned |
| `AI-030` | AI Cross-Document Search | Docs[] | Matches | Vector/Chunk Search | Yes | Premium | P6 | Planned |
| `AI-031` | AI Knowledge Base | Docs[] | Q&A | Vector DB + Gemini | Yes | Premium | P6 | Planned |
| `AI-032` | AI Meeting Summary | Transcript/Doc | Summary | Gemini API | Yes | Freemium | P6 | Planned |
| `AI-033` | AI Research Paper Analyzer | PDF | Analysis | Gemini API | Yes | Freemium | P6 | Planned |
| `AI-034` | AI Academic Citation Assistant | PDF/Text | Citations | Gemini API | Yes | Freemium | P6 | Planned |
| `AI-035` | AI Plagiarism Checker | Text/Doc | Report | External Similarity API | Yes | Premium | P6 | Planned |
| `AI-036` | AI Diagram Generator | Prompt/Doc | Mermaid/SVG | Gemini API | Yes | Freemium | P6 | Planned |

---

## Category G: Business Document Tools (22 Tools)
| ID | Tool Name | Input | Output | Backend Tech | AI | Tier | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| `BIZ-001` | Invoice Generator | Form JSON | PDF | Puppeteer / `pdf-lib` | No | Free | P7 | Planned |
| `BIZ-002` | Invoice to Excel | PDF/Image | XLSX | Gemini/OCR + `exceljs` | Yes | Premium | P7 | Planned |
| `BIZ-003` | Receipt Scanner | Image/PDF | JSON | Vision/OCR API | Yes | Premium | P7 | Planned |
| `BIZ-004` | Receipt to Excel | Image/PDF | XLSX | Vision/OCR + `exceljs` | Yes | Premium | P7 | Planned |
| `BIZ-005` | Purchase Order Generator | Form JSON | PDF | Puppeteer / `pdf-lib` | No | Free | P7 | Planned |
| `BIZ-006` | Quotation Generator | Form JSON | PDF | Puppeteer / `pdf-lib` | No | Free | P7 | Planned |
| `BIZ-007` | Estimate Generator | Form JSON | PDF | Puppeteer / `pdf-lib` | No | Free | P7 | Planned |
| `BIZ-008` | Delivery Note Generator | Form JSON | PDF | Puppeteer / `pdf-lib` | No | Free | P7 | Planned |
| `BIZ-009` | Business Report Generator | JSON/Docs | PDF/DOCX | Gemini + `docx` | Yes | Premium | P7 | Planned |
| `BIZ-010` | Expense Report Generator | CSV/Form | PDF/XLSX | `exceljs` + `pdf-lib` | No | Freemium | P7 | Planned |
| `BIZ-011` | Bank Statement Analyzer | PDF | JSON/Report | `pdf-parse` + Gemini | Yes | Premium | P7 | Planned |
| `BIZ-012` | Bank Statement to Excel | PDF | XLSX | `pdf-parse` + `exceljs` | Opt | Premium | P7 | Planned |
| `BIZ-013` | Payslip Generator | Form JSON | PDF | Puppeteer / `pdf-lib` | No | Freemium | P7 | Planned |
| `BIZ-014` | Contract Generator | Form/Prompt | DOCX/PDF | Gemini + `docx` | Yes | Premium | P7 | Planned |
| `BIZ-015` | Contract Risk Analyzer | PDF/DOCX | Report | Gemini API | Yes | Premium | P7 | Planned |
| `BIZ-016` | Certificate Generator | Form/CSV | PDF | `pdf-lib` / Puppeteer | No | Free | P7 | Planned |
| `BIZ-017` | ID Card Generator | Form/Image | PDF/PNG | Puppeteer / `sharp` | No | Freemium | P7 | Planned |
| `BIZ-018` | Business Letter Generator | Form/Prompt | DOCX/PDF | Gemini + `docx` | Opt | Free | P7 | Planned |
| `BIZ-019` | Resume Generator | Form/JSON | PDF/DOCX | Puppeteer / `docx` | Opt | Freemium | P7 | Planned |
| `BIZ-020` | Cover Letter Generator | Form/Prompt | PDF/DOCX | Gemini + `docx` | Yes | Freemium | P7 | Planned |
| `BIZ-021` | Proposal Generator | Form/Prompt | PDF/DOCX | Gemini + `docx` | Yes | Premium | P7 | Planned |
| `BIZ-022` | Meeting Minutes Generator | Notes/Audio | DOCX/PDF | Gemini + `docx` | Yes | Freemium | P7 | Planned |

---

## Category H: Forms & Data Extraction (12 Tools)
| ID | Tool Name | Input | Output | Backend Tech | AI | Tier | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| `FRM-001` | PDF Form Builder | UI Schema | PDF | `pdf-lib` | No | Premium | P7 | Planned |
| `FRM-002` | Online Form Builder | UI Schema | Web Form | React + MongoDB | No | Freemium | P7 | Planned |
| `FRM-003` | Form to PDF | Submission | PDF | `pdf-lib` | No | Free | P7 | Planned |
| `FRM-004` | Form to Excel | Submissions | XLSX | `exceljs` | No | Freemium | P7 | Planned |
| `FRM-005` | Form Data Extractor | PDF | JSON/CSV | `pdf-lib` | No | Freemium | P7 | Planned |
| `FRM-006` | Document Classifier | PDF/DOCX | Label | Gemini API | Yes | Freemium | P7 | Planned |
| `FRM-007` | ID Document Scanner | Image/PDF | JSON | Vision/OCR API | Yes | Premium | P7 | Planned |
| `FRM-008` | Passport Data Extractor | Image/PDF | JSON | Vision/OCR + MRZ | Yes | Premium | P7 | Planned |
| `FRM-009` | Structured Data to JSON | PDF/DOCX | JSON | Gemini API | Yes | Freemium | P7 | Planned |
| `FRM-010` | Bulk Data Extractor | Docs[] | CSV/JSON | Worker + Gemini | Yes | Premium | P7 | Planned |
| `FRM-011` | Document OCR | Image/PDF | TXT/PDF | Tesseract / OCR API | No | Premium | P5 | Planned |
| `FRM-012` | Bulk Document Processing | Docs[] | ZIP | BullMQ Worker | No | Premium | P10 | Planned |

---

## Category I: Document Generation (14 Tools)
| ID | Tool Name | Input | Output | Backend Tech | AI | Tier | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| `GEN-001` | PDF Generator | HTML/JSON | PDF | Puppeteer / `pdf-lib` | No | Free | P7 | Planned |
| `GEN-002` | DOCX Generator | JSON | DOCX | `docx` | No | Free | P7 | Planned |
| `GEN-003` | Excel Report Generator | JSON | XLSX | `exceljs` | No | Freemium | P7 | Planned |
| `GEN-004` | Document Template Builder | UI/HTML | Template | Handlebars + MongoDB | No | Premium | P7 | Planned |
| `GEN-005` | PDF Template Editor | PDF/JSON | Template | `pdf-lib` | No | Premium | P7 | Planned |
| `GEN-006` | Mail Merge | Template+CSV | PDF/DOCX[] | `docx` / `pdf-lib` | No | Premium | P7 | Planned |
| `GEN-007` | Bulk PDF Generator | Template+CSV | ZIP(PDF) | Puppeteer + `archiver` | No | Premium | P7 | Planned |
| `GEN-008` | Certificate Generator | Form/CSV | PDF | `pdf-lib` | No | Free | P7 | Planned |
| `GEN-009` | ID Card Generator | Form/CSV | PDF/PNG | Puppeteer | No | Freemium | P7 | Planned |
| `GEN-010` | Business Letter Generator | Form | DOCX/PDF | `docx` | Opt | Free | P7 | Planned |
| `GEN-011` | Resume Generator | Form | PDF/DOCX | Puppeteer / `docx` | Opt | Freemium | P7 | Planned |
| `GEN-012` | Cover Letter Generator | Form | PDF/DOCX | Gemini + `docx` | Yes | Freemium | P7 | Planned |
| `GEN-013` | Proposal Generator | Form | PDF/DOCX | Gemini + `docx` | Yes | Premium | P7 | Planned |
| `GEN-014` | Meeting Minutes Generator | Notes | DOCX/PDF | Gemini + `docx` | Yes | Freemium | P7 | Planned |

---

## Category J: E-Signature & Workflow (12 Tools)
| ID | Tool Name | Input | Output | Backend Tech | AI | Tier | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| `SIG-001` | E-Signature Request | PDF+Emails | Workflow | `pdf-lib` + Email | No | Premium | P8 | Planned |
| `SIG-002` | Signature Tracking | Request ID | Status | MongoDB | No | Premium | P8 | Planned |
| `SIG-003` | Document Approval | Doc+Users | Status | MongoDB | No | Premium | P8 | Planned |
| `SIG-004` | Approval Workflow Builder | Rules | Workflow | MongoDB + Node | No | Premium | P8 | Planned |
| `SIG-005` | Sign Multiple Documents | PDF[] | PDF[] | `pdf-lib` | No | Premium | P8 | Planned |
| `SIG-006` | Signature Audit Trail | Request ID | PDF/JSON | MongoDB + `pdf-lib` | No | Premium | P8 | Planned |
| `SIG-007` | Document Expiry Reminder | Doc+Date | Email | Cron / `node-cron` | No | Premium | P8 | Planned |
| `SIG-008` | Document Sharing | Doc ID | Signed Link | Supabase + MongoDB | No | Freemium | P8 | Planned |
| `SIG-009` | Document Version Control | Doc ID | Versions | Supabase + MongoDB | No | Premium | P8 | Planned |
| `SIG-010` | Team Document Workspace | Team ID | Workspace | MongoDB RBAC | No | Premium | P8 | Planned |
| `SIG-011` | Secure Document Sharing | Doc+Pass | Link | JWT + Supabase | No | Freemium | P8 | Planned |
| `SIG-012` | Automated Document Workflow | Trigger+Action | Execution | BullMQ / Worker | No | Premium | P8 | Planned |

---

## Category K: E-book & Publishing (10 Tools)
| ID | Tool Name | Input | Output | Backend Tech | AI | Tier | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| `EBK-001` | PDF to EPUB | PDF | EPUB | Calibre (`ebook-convert`) | No | Freemium | P9 | Planned |
| `EBK-002` | EPUB to PDF | EPUB | PDF | Calibre (`ebook-convert`) | No | Free | P9 | Planned |
| `EBK-003` | EPUB Reader | EPUB | View | `epubjs` (Frontend) | No | Free | P9 | Planned |
| `EBK-004` | MOBI to PDF | MOBI | PDF | Calibre (`ebook-convert`) | No | Free | P9 | Planned |
| `EBK-005` | PDF to Flipbook | PDF | HTML View | `pdfjs` + Flipbook UI | No | Freemium | P9 | Planned |
| `EBK-006` | Booklet Maker | PDF | PDF | `pdf-lib` (imposition) | No | Free | P9 | Planned |
| `EBK-007` | PDF to HTML Flipbook | PDF | HTML/ZIP | `pdfjs` + `archiver` | No | Freemium | P9 | Planned |
| `EBK-008` | Table of Contents Generator | PDF/DOCX | PDF/TOC | `pdf-lib` | Opt | Free | P9 | Planned |
| `EBK-009` | E-book Cover Generator | Form/Prompt | PNG/PDF | `sharp` / AI Image | Opt | Freemium | P9 | Planned |
| `EBK-010` | Page Layout Analyzer | PDF | JSON | `pdfjs-dist` | No | Freemium | P9 | Planned |

---

## Category L: Developer & Automation (29 Tools)
| ID | Tool Name | Input | Output | Backend Tech | AI | Tier | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| `DEV-001` | PDF API Dashboard | Account | UI/Keys | Express + MongoDB | No | Freemium | P10 | Planned |
| `DEV-002` | API Usage Monitor | API Key | Metrics | MongoDB `Usage` | No | Freemium | P10 | Planned |
| `DEV-003` | Webhook Manager | URL+Events | Webhooks | Express + Queue | No | Premium | P10 | Planned |
| `DEV-004` | Document Processing Workflow | Pipeline | Output | BullMQ / Worker | No | Premium | P10 | Planned |
| `DEV-005` | Bulk File Processing | Files[] | ZIP | BullMQ / Worker | No | Premium | P10 | Planned |
| `DEV-006` | Scheduled Processing | Cron+Job | Output | `node-cron` + Worker | No | Premium | P10 | Planned |
| `DEV-007` | URL to PDF | URL | PDF | Puppeteer | No | Free | P10 | Planned |
| `DEV-008` | Website Screenshot to PDF | URL | PDF | Puppeteer | No | Free | P10 | Planned |
| `DEV-009` | HTML to Image | HTML | PNG/JPG | Puppeteer | No | Free | P10 | Planned |
| `DEV-010` | JSON Formatter | JSON | JSON | Pure JS (Frontend) | No | Free | P10 | Planned |
| `DEV-011` | JSON Validator | JSON | Status | Pure JS (Frontend) | No | Free | P10 | Planned |
| `DEV-012` | XML Formatter | XML | XML | `fast-xml-parser` | No | Free | P10 | Planned |
| `DEV-013` | XML to JSON | XML | JSON | `fast-xml-parser` | No | Free | P10 | Planned |
| `DEV-014` | Base64 Encoder/Decoder | Text/File | Text/File | Node `Buffer` / JS | No | Free | P10 | Planned |
| `DEV-015` | PDF Processing Logs | Job ID | Logs | MongoDB | No | Freemium | P10 | Planned |
| `DEV-016` | File Converter | File | File | Unified Router | No | Free | P10 | Planned |
| `DEV-017` | File Compressor | File | File | `gs` / `sharp` / `zlib` | No | Free | P10 | Planned |
| `DEV-018` | File Merger | Files[] | File | `pdf-lib` / `docx` | No | Free | P10 | Planned |
| `DEV-019` | File Splitter | File | Files[] | `pdf-lib` / `jszip` | No | Free | P10 | Planned |
| `DEV-020` | ZIP Extractor | ZIP | Files[] | `adm-zip` | No | Free | P10 | Planned |
| `DEV-021` | ZIP Creator | Files[] | ZIP | `archiver` | No | Free | P10 | Planned |
| `DEV-022` | Text to PDF | TXT | PDF | `pdf-lib` | No | Free | P10 | Planned |
| `DEV-023` | Markdown to PDF | MD | PDF | `marked` + Puppeteer | No | Free | P10 | Planned |
| `DEV-024` | QR Code Generator | Text/URL | PNG/SVG | `qrcode` | No | Free | P10 | Planned |
| `DEV-025` | Barcode Generator | Text | PNG/SVG | `bwip-js` | No | Free | P10 | Planned |
| `DEV-026` | Text Compare | Text[2] | Diff | `diff` | No | Free | P10 | Planned |
| `DEV-027` | Word Counter | Text | Stats | Pure JS | No | Free | P10 | Planned |
| `DEV-028` | Character Counter | Text | Stats | Pure JS | No | Free | P10 | Planned |
| `DEV-029` | Case Converter | Text | Text | Pure JS | No | Free | P10 | Planned |

---

## Category M: Document Quality & Compliance (11 Tools)
| ID | Tool Name | Input | Output | Backend Tech | AI | Tier | Priority | Status |
|---|---|---|---|---|---|---|---|---|
| `QAL-001` | PDF Compliance Checker | PDF | Report | `verapdf` / `gs` | No | Premium | P10 | Planned |
| `QAL-002` | PDF/A Conversion Validator | PDF | Report | `verapdf` | No | Premium | P10 | Planned |
| `QAL-003` | PDF Accessibility Fixer | PDF | PDF | `pdf-lib` + AI | Opt | Premium | P10 | Planned |
| `QAL-004` | PDF Font Embedding Checker | PDF | Report | `pdfjs-dist` | No | Freemium | P10 | Planned |
| `QAL-005` | PDF Broken Link Checker | PDF | Report | `pdfjs` + `fetch` | No | Freemium | P10 | Planned |
| `QAL-006` | PDF Page Overflow Checker | PDF | Report | `pdfjs-dist` | No | Freemium | P10 | Planned |
| `QAL-007` | Document Quality Checker | PDF/DOCX | Report | `pdf-parse` + rules | No | Freemium | P10 | Planned |
| `QAL-008` | Document Duplicate Finder | Docs[] | Matches | SHA-256 + text hash | No | Freemium | P10 | Planned |
| `QAL-009` | Document Expiry Checker | Docs[] | Alerts | MongoDB | No | Premium | P10 | Planned |
| `QAL-010` | Document Consistency Checker | Docs[] | Report | Gemini API | Yes | Premium | P10 | Planned |
| `QAL-011` | PDF Security Validator | PDF | Report | `qpdf` + `pdf-lib` | No | Free | P10 | Planned |

---

## Category N: Account & Workspace Features (15 Features)
| ID | Feature Name | Backend Tech | Tier | Priority | Status |
|---|---|---|---|---|---|
| `ACC-001` | My Documents | MongoDB `AIDocument` + Supabase | Free | P1 | Implemented |
| `ACC-002` | Recent Files | MongoDB `AIDocument` | Free | P1 | Implemented |
| `ACC-003` | Processing History | MongoDB `ProcessingHistory` | Free | P1 | Implemented |
| `ACC-004` | Download History | MongoDB `ProcessedFile` | Free | P11 | Planned |
| `ACC-005` | Saved AI Conversations | MongoDB `AIConversation` | Free | P11 | Planned |
| `ACC-006` | Favorite Tools | MongoDB `User` | Free | P11 | Planned |
| `ACC-007` | Recently Used Tools | MongoDB `ProcessingHistory` | Free | P11 | Planned |
| `ACC-008` | Usage Statistics | MongoDB `Usage` | Free | P1 | Implemented |
| `ACC-009` | Storage Management | Supabase + MongoDB | Freemium | P11 | Planned |
| `ACC-010` | User Profile | MongoDB `User` | Free | P1 | Implemented |
| `ACC-011` | Notification Center | MongoDB + Email | Free | P11 | Planned |
| `ACC-012` | Subscription Management | MongoDB `Subscription` | Free | P1 | Implemented |
| `ACC-013` | API Access | Express API Keys | Premium | P11 | Planned |
| `ACC-014` | Document Sharing | Supabase Signed URLs | Freemium | P11 | Planned |
| `ACC-015` | Team Workspace | MongoDB RBAC | Premium | P11 | Planned |

---

## Category O: Admin Panel Features (14 Features)
| ID | Feature Name | Backend Tech | Tier | Priority | Status |
|---|---|---|---|---|---|
| `ADM-001` | Admin Dashboard | Express + MongoDB | Admin | P1 | Implemented |
| `ADM-002` | User Management | Express + MongoDB | Admin | P1 | Implemented |
| `ADM-003` | User Activity | MongoDB `ProcessingHistory` | Admin | P11 | Planned |
| `ADM-004` | Tool Usage Analytics | MongoDB `Usage` | Admin | P1 | Implemented |
| `ADM-005` | File Processing Statistics | MongoDB `ProcessingHistory` | Admin | P1 | Implemented |
| `ADM-006` | Storage Monitoring | Supabase Admin API | Admin | P11 | Planned |
| `ADM-007` | Premium Subscription Management | MongoDB `Subscription` | Admin | P1 | Implemented |
| `ADM-008` | Free Usage Limit Management | Configurable `PLAN_LIMITS` | Admin | P11 | Planned |
| `ADM-009` | AI API Usage Monitoring | MongoDB `Usage` | Admin | P11 | Planned |
| `ADM-010` | Failed Processing Logs | MongoDB `ProcessingHistory` | Admin | P1 | Implemented |
| `ADM-011` | System Health | `GET /api/health` | Admin | P1 | Implemented |
| `ADM-012` | Support Ticket Management | MongoDB `Ticket` | Admin | P11 | Planned |
| `ADM-013` | Content Management | MongoDB `Content` | Admin | P11 | Planned |
| `ADM-014` | Announcement Management | MongoDB `Announcement` | Admin | P11 | Planned |
