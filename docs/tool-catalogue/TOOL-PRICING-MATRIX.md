# Tool Pricing & Freemium Matrix

## 1. Plan Architecture (Configurable in `backend/src/config/env.js`)
- **Free Plan**: 10 MB max file size, 3 operations/day per core PDF/Document tool, limited AI requests (3 summaries, 5 chats, 2 extractions/day), limited AI Presentation generations (e.g., 2/month, up to 10 slides).
- **Premium Plan**: 50 MB max file size, 100+ operations/day, 100–200+ AI requests/day, higher AI Presentation generation limits (5, 10, 15, 20 slides, all themes, PPTX + PDF export), batch processing, OCR, e-signatures, and API access.

## 2. Cost-Driven Tiering Rules
| Tier | Tool Types | Rationale |
|---|---|---|
| **Free** | Lightweight `pdf-lib` operations (Merge, Split, Rotate, Watermark, Page Numbers), `mammoth` text extraction, client-side dev utilities (JSON/Word/Char counter) | Minimal CPU/RAM cost; no external API cost. |
| **Freemium** | AI Document Assistant, AI Presentation Generator, PDF-to-Excel, Image Enhancer, Form Data Extractor | Moderate CPU or LLM token cost; capped daily/monthly on Free, expanded on Premium. |
| **Premium** | OCR PDF, Background Remover, Plagiarism Checker, Strong Compression, PPT-to-Video, Bulk Processing, E-Signature Workflows, Team Workspace, API Webhooks | High CPU/RAM (FFmpeg, OpenCV, Tesseract, Puppeteer) or expensive third-party APIs. |
