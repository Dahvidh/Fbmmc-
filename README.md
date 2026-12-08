# FBMMC Ikate Website

A Next.js + TypeScript church website for Folawiyo Bankole Memorial Methodist Church, Ikate, Surulere, Lagos.

## Technology
- Next.js App Router + React + TypeScript
- Tailwind CSS v4 (with a custom Methodist-inspired design system)
- Motion for accessible, reduced-motion-aware animation
- Lucide React icons
- Vercel hosting; GitHub is the content source and version history

No website builder or external app platform is required. Google Fonts and the Unsplash image URLs are optional remote assets; the application itself runs on Next.js.

## Local development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Admin content studio
Visit `/admin`. The password-protected editor reads and writes `content/site.json` through the Next.js route handler at `/api/admin`. Updates are committed to GitHub and trigger a Vercel build when Git integration is connected.

Configure these Vercel environment variables:
- `ADMIN_PASSWORD`: a long, unique administrator password
- `SESSION_SECRET`: a cryptographically random secret (at least 32 bytes)
- `GITHUB_TOKEN`: fine-grained GitHub token restricted to this repository, with Contents read/write access
- Optional: `GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_BRANCH` (defaults: `Dahvidh`, `Fbmmc-`, `main`)

Never put secrets in browser code or in `content/site.json`. The public site intentionally does not accept or store private prayer requests. Do not put pastoral or sensitive information in the public content file.

## Deployment
Import `Dahvidh/Fbmmc-` into Vercel and use the default Next.js framework preset. Build command and output settings should remain at their defaults. Add the environment variables above before enabling the admin editor.

## Content verification
Service schedules, direct contact details, official mission and vision, church history, ministry details, giving instructions and social accounts must be confirmed by church leadership before publishing. The site intentionally avoids unverified account numbers or claims of an active livestream.
