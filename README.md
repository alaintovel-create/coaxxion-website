# Coaxxion Business Solutions — Website

Pure-play ServiceNow partner website built with Next.js 14.

## Quick Deploy to Vercel (5 minutes)

### Step 1: Create accounts (if you don't have them)
- Go to https://github.com and create a free account
- Go to https://vercel.com and sign up with your GitHub account

### Step 2: Upload this project to GitHub
1. On GitHub, click the **+** icon (top right) → **New repository**
2. Name it `coaxxion-website` (private is fine)
3. Click **Create repository**
4. On the next page, click **uploading an existing file**
5. Drag and drop ALL files from this folder into the upload area
6. Click **Commit changes**

### Step 3: Deploy on Vercel
1. Go to https://vercel.com/dashboard
2. Click **Add New → Project**
3. Select your `coaxxion-website` repository
4. Framework Preset should auto-detect **Next.js** — leave all defaults
5. Click **Deploy**
6. Wait ~60 seconds — your site is live!

### Step 4: Connect your domain
1. In Vercel, go to your project → **Settings → Domains**
2. Enter `coaxxion.com` and click **Add**
3. Vercel will show you DNS records to add at your domain registrar
4. Add those records (typically an A record and/or CNAME)
5. Wait up to 24 hours for DNS propagation (usually much faster)

## Updating Content
1. Edit any file in the `app/` folder (page content) or `lib/` folder (data)
2. Push to GitHub
3. Vercel automatically rebuilds in ~30 seconds

## Project Structure
```
app/                  → Page routes (each folder = one URL)
  page.js             → Homepage (coaxxion.com/)
  contact/page.js     → Contact page (/contact)
  advisory/page.js    → Advisory service page (/advisory)
  spm/page.js         → SPM service page (/spm)
  ...etc
components/           → Reusable components
  Nav.js              → Navigation bar
  Footer.js           → Site footer
  ServicePage.js      → Template for service pages
  PlaceholderPage.js  → Template for coming-soon pages
lib/                  → Shared data and utilities
  brand.js            → Colors, fonts, shared components
  services.js         → All service page content
public/images/        → Logo files and badges
```

## Tech Stack
- Next.js 14 (App Router)
- React 18
- Static export (no server needed)
- Hosted free on Vercel
