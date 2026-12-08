# FBMMC Ikate Website

A standalone, responsive church website for Folawiyo Bankole Memorial Methodist Church, Ikate, Surulere, Lagos.

## Stack
- Semantic HTML, CSS and vanilla JavaScript — no frontend framework or npm dependencies
- Vercel static hosting with one Node serverless function
- GitHub repository as the content source and version history

## Content Studio
Visit `/admin.html`. The content editor is password-protected and commits public website content to `content/site.json` through the GitHub API. A successful content update triggers a Vercel deployment when Git integration is connected.

Configure these Vercel environment variables:
- `ADMIN_PASSWORD`: a long, unique administrator password
- `SESSION_SECRET`: a random secret of at least 32 bytes
- `GITHUB_TOKEN`: fine-grained GitHub token with Contents: Read and write permission for this repository
- Optional: `GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_BRANCH` (defaults: Dahvidh, Fbmmc-, main)

Use a GitHub fine-grained token restricted to this repository. Never place secrets in browser code or commit them to this repository. The public website displays only public church content. Do not store prayer requests or sensitive pastoral information in the public content JSON.

## Content verification
Service schedules, direct contact details, leadership, official history, giving details and social accounts are intentionally marked for confirmation. Verify these with church leadership before publishing. The current website does not publish unverified bank details or claim an active livestream.

## Deployment
Connect the repository to Vercel. The site is static at the repository root; Vercel detects `api/admin.js` as a Node serverless function.
