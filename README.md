# Grand Studio — Brand Intake

An interactive brand discovery tool that walks clients through a structured intake process, generates a **Brand Intelligence Brief**, and emails it to the Grand Studio team.

Built with React + Vite. Deployed on Vercel with serverless email via Resend.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

> **Note:** The email feature requires Vercel's serverless runtime. It won't work with `npm run dev` alone. Use `vercel dev` locally to test email sending (see below).

## Deploy to Vercel

### 1. Set up Resend

1. Create a free account at [resend.com](https://resend.com)
2. Verify your domain (`grandstudio.ky`) in Resend → Domains
   - Add the DNS records Resend provides (SPF, DKIM, DMARC)
   - Until verified, you can only send to your own email
3. Create an API key in Resend → API Keys

### 2. Deploy

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import repo
3. In **Environment Variables**, add:
   - `RESEND_API_KEY` = your Resend API key
4. Click **Deploy**

### 3. Test Locally with Vercel CLI

```bash
npm i -g vercel
vercel link          # link to your Vercel project
vercel env pull      # pulls RESEND_API_KEY into .env.local
vercel dev           # runs dev server with serverless functions
```

## Project Structure

```
├── api/
│   └── send-brief.js       # Vercel serverless function (Resend email)
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx             # React entry point
│   ├── index.css            # Global styles
│   └── App.jsx              # Full intake app
├── index.html               # Entry HTML with Google Fonts
├── vercel.json              # Vercel routing config
├── vite.config.js
├── package.json
├── .env.example             # Required env vars
└── TROUBLESHOOTING.md       # Common issues & fixes
```

## Features

- 10-section guided intake (Full or Quick Start)
- Chip-based multiple choice + free text inputs
- Sidebar progress navigation
- Plan selection with visual cards
- One-click Brief generation & clipboard copy
- Auto-email to Grand Studio team on completion
- Styled HTML email with branded header
- Responsive layout

## Email Recipients

Briefs are sent to:
- `grandstudioky@gmail.com`
- `mark@grandstudio.ky`

To change recipients, edit the `RECIPIENTS` array in `api/send-brief.js`.
