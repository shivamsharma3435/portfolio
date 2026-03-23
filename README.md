# Personal Portfolio — Next.js

A clean, minimal, and professional developer portfolio built with **Next.js 14**, **JavaScript**, and **Tailwind CSS**.

## Sections
- **Hero** — Name, tagline, and CTA buttons
- **About** — Brief bio and quick stats
- **Skills** — Grouped by domain (Core CS, ML, MERN, DevOps, Tools)
- **Projects** — Showcase with tags, live link, and source
- **Training** — Courses, internships, certifications
- **Education** — Timeline-style academic background
- **Contact** — Social links and email

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production
```bash
npm run build
npm start
```

---

## Customisation Checklist

Before deploying, update these placeholders:

### `app/layout.js`
- [ ] Change `title` and `description` metadata to your name

### `components/Hero.js`
- [ ] Replace `Your Name` with your actual name
- [ ] Update the description paragraph

### `components/About.js`
- [ ] Update the three bio paragraphs

### `components/Skills.js`
- [ ] Add/remove skills as needed

### `components/Projects.js`
- [ ] Replace all 4 projects with your real projects
- [ ] Update `link` and `github` URLs

### `components/Training.js`
- [ ] Replace with your actual courses/internships
- [ ] Update certificate links

### `components/Education.js`
- [ ] Fill in your university, school, CGPA/percentage, year

### `components/Contact.js`
- [ ] Update GitHub, LinkedIn, Twitter, and email links/handles
- [ ] Update `copyEmail` value to your real email

### `components/Footer.js`
- [ ] Replace `Your Name`

---

## Deploying on Vercel

### Option A — Vercel CLI (recommended)
```bash
npm i -g vercel
vercel
```
Follow the prompts. Vercel auto-detects Next.js — no extra config needed.

### Option B — GitHub + Vercel Dashboard
1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Click **Deploy** — done!

Every `git push` to `main` will auto-deploy.

---

## Tech Stack
- [Next.js 14](https://nextjs.org/) — App Router
- [Tailwind CSS 3](https://tailwindcss.com/)
- [DM Serif Display + DM Sans + DM Mono](https://fonts.google.com/) — Google Fonts
- [Vercel](https://vercel.com/) — Hosting
