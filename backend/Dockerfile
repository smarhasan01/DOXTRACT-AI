FROM node:22-bookworm-slim

# Install LibreOffice Writer (headless DOCX->PDF) and Ghostscript (PDF compression)
RUN apt-get update && apt-get install -y --no-install-recommends \
    libreoffice-writer \
    libreoffice-core \
    ghostscript \
    fonts-liberation \
    ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

ENV NODE_ENV=production
ENV PORT=5000
ENV LIBREOFFICE_PATH=soffice
ENV GHOSTSCRIPT_PATH=gs

EXPOSE 5000

CMD ["node", "server.js"]
