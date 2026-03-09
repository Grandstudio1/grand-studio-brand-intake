# Troubleshooting Guide — Grand Studio Brand Intake

This document covers the architecture, setup process, and every common issue you might hit when deploying and maintaining this project.

---

## Architecture Overview

The app has two parts:

1. **Frontend** — A React single-page app (built with Vite) that runs entirely in the browser. It collects intake data, generates the brief as a text string, and sends it to the backend via `fetch("/api/send-brief")`.

2. **Backend** — A single Vercel serverless function (`api/send-brief.js`) that receives the brief text and sends it as an email using the Resend API. It runs on Vercel's Node.js runtime, not in the browser.

```
[Browser: React App]
       │
       ├── "Copy Brief" → clipboard (no server needed)
       │
       └── "Email Brief" → POST /api/send-brief
                                │
                          [Vercel Serverless Function]
                                │
                          [Resend API] → Email
                                │
                          grandstudioky@gmail.com
                          mark@grandstudio.ky
```

---

## Setup Checklist

Before anything works end-to-end, you need all of these:

- [ ] Node.js 18+ installed locally
- [ ] Resend account created (resend.com)
- [ ] Domain verified in Resend OR using Resend's test mode
- [ ] Resend API key generated
- [ ] API key added to Vercel as `RESEND_API_KEY` environment variable
- [ ] Project deployed to Vercel (or using `vercel dev` locally)

---

## Common Issues

### 1. "Email Brief" button does nothing / returns 404

**Cause:** The serverless function at `/api/send-brief` isn't available.

**Why it happens:**
- You're running `npm run dev` (Vite dev server), which doesn't know about the `/api` folder. Vite only serves the frontend.
- Vercel serverless functions only work on Vercel's infrastructure or via `vercel dev`.

**Fix:**
```bash
npm i -g vercel
vercel link          # first time: connects to your Vercel project
vercel env pull      # downloads RESEND_API_KEY to .env.local
vercel dev           # starts local server WITH serverless functions
```

Now both the frontend and `/api/send-brief` will work at `http://localhost:3000`.

---

### 2. Email sends but never arrives

**Possible causes:**

**a) Domain not verified in Resend**
- Resend requires domain verification before sending to external addresses.
- Go to Resend → Domains → check that `grandstudio.ky` shows "Verified".
- You need to add 3 DNS records (SPF, DKIM, DMARC) at your domain registrar.
- DNS propagation can take up to 48 hours (usually 15–60 min).

**b) "From" address domain mismatch**
- The `from` field in `api/send-brief.js` is set to `intake@grandstudio.ky`.
- This domain MUST match a verified domain in Resend.
- If you haven't verified `grandstudio.ky`, change it to use Resend's shared domain:
  ```js
  from: "Grand Studio Intake <onboarding@resend.dev>",
  ```
  Note: `@resend.dev` only works for sending to your own verified email, not to external addresses.

**c) Email landed in spam**
- Check spam/junk folders.
- Ensure DMARC, SPF, and DKIM records are all correctly configured.
- Gmail is especially strict — proper DNS setup is required.

**d) Resend free tier limits**
- Free plan: 100 emails/day, 3,000/month.
- Check Resend dashboard → Logs to see if the email was accepted.

---

### 3. 500 error on email send

**Cause:** Usually a bad or missing API key.

**Checks:**
1. In Vercel dashboard → Settings → Environment Variables, confirm `RESEND_API_KEY` exists and starts with `re_`.
2. Make sure the variable is available in the **Production** environment (and Preview/Development if testing there).
3. After adding/changing env vars, **redeploy** — Vercel doesn't hot-reload env vars on existing deployments.

**To see the actual error:**
- Vercel dashboard → your project → Deployments → click latest → Logs tab
- Or locally: `vercel dev` shows function logs in your terminal.

---

### 4. CORS errors in browser console

**Cause:** This shouldn't happen because the API route is on the same domain as the frontend. But if you see CORS errors:

- Make sure you're accessing the app via the Vercel URL (not `localhost:5173` while the API is on a different port).
- If testing locally, use `vercel dev` which serves everything on one port.
- Don't try to call the API from a different domain.

---

### 5. Build fails on Vercel

**Common causes:**

**a) Import error for `resend`**
- The `resend` package is in `dependencies` in `package.json`. Vercel installs it during build.
- If you accidentally moved it to `devDependencies`, Vercel won't install it for the serverless function.

**b) Node.js version mismatch**
- The serverless function uses ES module syntax (`import`). Requires Node 18+.
- In Vercel dashboard → Settings → General → Node.js Version, set to 18.x or 20.x.
- Or add to `package.json`:
  ```json
  "engines": { "node": ">=18" }
  ```

**c) `vercel.json` syntax error**
- Validate JSON at jsonlint.com if you've edited it.

---

### 6. Email sends but looks broken / plain text only

**Cause:** Some email clients strip HTML or display plain text fallback.

**The function sends both:**
- `html` — styled version with branded header
- `text` — plain text fallback (the raw brief)

If the HTML version looks wrong:
- Email HTML has strict constraints — no external CSS, no JavaScript.
- All styles must be inline (they already are in our template).
- Test with tools like Litmus or Mailtrap if you want pixel-perfect email rendering.

---

### 7. Want to change recipient email addresses

Edit the `RECIPIENTS` array in `api/send-brief.js`:

```js
const RECIPIENTS = [
  "grandstudioky@gmail.com",
  "mark@grandstudio.ky",
  "new-person@example.com",  // add more here
];
```

Commit, push, and Vercel auto-redeploys.

**Alternatively**, to make recipients configurable without code changes, move them to environment variables:

```js
// In api/send-brief.js
const RECIPIENTS = process.env.EMAIL_RECIPIENTS?.split(",") || [];
```

Then in Vercel env vars: `EMAIL_RECIPIENTS=grandstudioky@gmail.com,mark@grandstudio.ky`

---

### 8. Want to change the "From" address

The `from` field in `api/send-brief.js` must use a domain verified in Resend:

```js
from: "Grand Studio Intake <intake@grandstudio.ky>",
```

You can change the display name ("Grand Studio Intake") freely, but the domain part must match your Resend verified domain.

---

### 9. `vercel dev` errors

**"Error: RESEND_API_KEY is not set"**
- Run `vercel env pull` to sync env vars from Vercel to `.env.local`.
- Or create `.env.local` manually:
  ```
  RESEND_API_KEY=re_xxxxxxxxxxxx
  ```

**"Cannot find module 'resend'"**
- Run `npm install` in the project root.

**Port conflict**
- `vercel dev` defaults to port 3000. If occupied:
  ```bash
  vercel dev --listen 3001
  ```

---

### 10. Google Fonts not loading

**Symptoms:** Fallback system fonts appear instead of DM Sans / Playfair Display.

**Checks:**
- The `<link>` tags are in `index.html` `<head>`, not in React (we moved them there for performance).
- If behind a corporate firewall/VPN, Google Fonts CDN might be blocked.
- As fallback, the CSS specifies `sans-serif` and `serif` so the app remains usable.

---

## Resend Domain Verification — Step by Step

This is the most common stumbling block, so here's the full process:

1. Log in to [resend.com](https://resend.com) → **Domains** → **Add Domain**
2. Enter `grandstudio.ky`
3. Resend gives you 3 DNS records to add:

   | Type  | Name                          | Value                          |
   |-------|-------------------------------|--------------------------------|
   | MX    | `send._domainkey`             | (Resend provides)              |
   | TXT   | `grandstudio.ky`              | `v=spf1 include:...`           |
   | CNAME | `resend._domainkey`           | (Resend provides)              |

4. Add these records in your DNS provider (wherever `grandstudio.ky` is registered — GoDaddy, Cloudflare, Namecheap, etc.)
5. Back in Resend, click **Verify**
6. Wait for propagation (check with `dig TXT grandstudio.ky` or mxtoolbox.com)

**Until verification completes**, you can only send to the email address associated with your Resend account. External recipients will silently fail.

---

## Local Development Workflow

For day-to-day development:

```bash
# Frontend only (no email)
npm run dev

# Full stack with email
vercel dev
```

For production-like testing:

```bash
npm run build        # builds to dist/
npm run preview      # serves built files locally
```

---

## Deployment Workflow

The project auto-deploys on every push to `main`:

```
git add .
git commit -m "update"
git push origin main
# → Vercel auto-builds and deploys
```

Preview deployments are created for pull requests / non-main branches.

---

## Security Notes

- The `RESEND_API_KEY` is only accessible server-side (in the serverless function). It is never sent to the browser.
- The API endpoint has basic validation (POST-only, size limit on brief content).
- There is no authentication on the email endpoint. If you want to prevent abuse, consider adding:
  - Rate limiting (Vercel's edge middleware or Upstash Redis)
  - A honeypot field in the form
  - reCAPTCHA / Turnstile
- For a low-traffic internal tool, the current setup is fine.

---

## Quick Reference

| Task                          | Command / Location                           |
|-------------------------------|----------------------------------------------|
| Start dev server              | `npm run dev`                                |
| Start with serverless         | `vercel dev`                                 |
| Build for production          | `npm run build`                              |
| Env vars (Vercel)             | Dashboard → Settings → Environment Variables |
| Env vars (local)              | `.env.local` or `vercel env pull`            |
| Email function                | `api/send-brief.js`                          |
| Change recipients             | `RECIPIENTS` array in `api/send-brief.js`    |
| Change "from" address         | `from` field in `api/send-brief.js`          |
| Resend dashboard              | resend.com → Emails (logs)                   |
| Vercel function logs          | Vercel dashboard → Deployments → Logs        |
