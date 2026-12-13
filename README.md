# Doxtract AI

**Your Documents. Smarter, Simpler, Faster.**

Doxtract AI is a full-stack document processing and AI document intelligence SaaS platform built with React, Vite, Tailwind CSS, Node.js, Express, MongoDB/Mongoose, `pdf-lib`, `pdf-parse`, `mammoth`, `docx`, and the Google Gemini API.

## Project Structure

- `frontend/` — React + Vite + Tailwind CSS SPA (deployable to Vercel)
- `backend/` — Node.js + Express REST API & document processing services
- `.env.example` — Required environment variables

## Local Setup

1. **Backend**
   ```bash
   cd doxtract-ai/backend
   npm install
   # Copy ../.env.example to .env and set MONGODB_URI, JWT_SECRET, GEMINI_API_KEY
   npm run dev
   ```
2. **Frontend**
   ```bash
   cd doxtract-ai/frontend
   npm install
   npm run dev
   ```

## External Dependencies & Limitations

- **Word to PDF** requires LibreOffice headless (`soffice`) installed on the backend/worker host.
- **Compress PDF** requires Ghostscript (`gs`) installed on the backend/worker host.
- **PDF to Word** uses text-based extraction (`pdf-parse` + `docx`); complex visual layouts may vary, and scanned PDFs without extractable text are rejected.
- **OCR** for scanned PDFs is not included in the MVP.
- **AI Assistant** requires a valid `GEMINI_API_KEY` in `backend/.env`.
