# Master Catalogue Summary — Doxtract AI

## 1. Catalogue Totals
- **Total Categories**: **15** (Categories A through O)
- **Total Tools & Features**: **350** entries across all 15 categories

## 2. Tool Count per Category
| Category | Count |
|---|---:|
| A. PDF Tools | 93 |
| B. Word and Document Tools | 16 |
| C. Excel and Spreadsheet Tools | 25 |
| D. PowerPoint Tools | 12 |
| E. Image Tools | 29 |
| F. AI Document Intelligence | 36 |
| G. Business Document Tools | 22 |
| H. Forms and Data Extraction | 12 |
| I. Document Generation | 14 |
| J. E-Signature and Workflow | 12 |
| K. E-book and Publishing | 10 |
| L. Developer and Automation | 29 |
| M. Document Quality and Compliance | 11 |
| N. Account and Workspace Features | 15 |
| O. Admin Panel Features | 14 |
| **Total** | **350** |

## 3. Currently Implemented vs. Planned
- **Implemented in Codebase**: Core Auth, Profile, Usage Limits, Subscriptions, My Documents, Processing History, Admin Overview/Users, Merge PDF, Split PDF, Word-to-PDF, PDF-to-Word, Compress PDF, and 4 AI Assistant capabilities (Summarize, Chat, Key Points, Data Extraction).
- **Planned (Phases 1–11)**: Remaining PDF manipulation tools, Office/Spreadsheet/PowerPoint suites, Freemium AI Presentation Generator, Image/OCR, Business Docs, E-Signatures, E-book, Developer APIs, and Compliance validators.

## 4. External & AI Dependencies
- **AI API (Google Gemini)**: Required for all Category F AI tools, AI Presentation Generator (`PPT-011`), AI Formula tools, and AI-assisted business/report generators.
- **External/Heavy Services**: OCR (Tesseract / Vision API), Background Removal, Plagiarism Checking, Puppeteer (URL/HTML-to-PDF), Calibre (EPUB/MOBI), VeraPDF (PDF/A & PDF/UA validation), and Redis/BullMQ for bulk background jobs.
