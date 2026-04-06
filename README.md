# Resumé Studio

A Next.js application for building resumes manually, importing **PDF**, **Word (DOCX)**, or **images** (PNG, JPEG, WebP, etc.) via server-side OCR, and running a rule-based **tracker readiness** check (sections, keywords from a job description, formatting signals, and length).

## Stack

- **Next.js 16** (App Router), **React 19**, **JavaScript** (`.js` / `.jsx`)
- **Tailwind CSS v4**
- **Zustand** with `localStorage` persistence (per browser)
- **@react-pdf/renderer** for PDF export
- **pdf-parse** and **mammoth** (server) for PDF/DOCX text extraction
- **tesseract.js** (server) for OCR on image uploads

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command       | Description              |
| ------------- | ------------------------ |
| `npm run dev` | Development with Turbopack |
| `npm run build` | Production build       |
| `npm run start` | Run production server  |
| `npm run lint`  | ESLint                 |

## Deployment

Deploy to [Vercel](https://vercel.com) or any Node host that supports Next.js. The parse API route uses the Node runtime (`pdf-parse`, `tesseract.js`). The first OCR request may be slower while language data loads; image parsing can take tens of seconds on cold starts—increase `maxDuration` on your host if needed.

## Notes

- **Public profile** URLs (`/profile/[slug]`) resolve against data stored in the visitor’s browser. Sharing a link works for people who already have that data, or as a demo on your own device. For multi-user hosting, add a database and authentication.
- Upload parsing uses heuristics on plain text; always review and edit in the builder.

## License

MIT
