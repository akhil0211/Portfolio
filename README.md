# Akhil Yuvraj — MBA Portfolio

A production-ready, Awwwards-inspired portfolio built with **Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion · GSAP + ScrollTrigger · Lenis · Recharts · Lucide**.

All content is populated from the resume (`Akhil_Yuvraj_Resume_ATS_Photo.docx`). **Nothing is invented** — fields the resume doesn't cover are `null` and hidden on the live site.

## Quick start

```bash
npm install
cp .env.example .env.local      # then fill in values (see below)
npm run dev                     # http://localhost:3000
```

Other scripts: `npm run build` · `npm start` · `npm run typecheck`

> In **development** (`npm run dev`) every missing field shows a dashed gold **ADD:** box so you can see what's still to fill in. In **production** those boxes are hidden.

## Editing content — one file

Everything lives in **`src/data/portfolio.ts`**: profile, bio, stats, education, experience, skills, case studies, achievements, certifications, articles, testimonials, contact details and socials. Edit it and the UI updates; no component changes needed.

| To do this | Edit |
|---|---|
| Change photo | replace `public/images/profile.jpg` (or change `profile.photo`) |
| Change resume | replace `public/Akhil-Yuvraj-Resume.pdf` (+ `.docx`) |
| Add MBA CGPA | `education[0].score` |
| Fill case-study gaps | any `null` in `caseStudies[n].sections` (methodology, solution, learnings…) |
| Add a chart to a case study | `caseStudies[n].chart` |
| Add credential IDs | `certifications[n].credentialId` |
| Add recommendations | `testimonials` — section appears automatically once non-empty |
| Add blog posts | `articles` — category filters appear when ≥ 2 categories |
| Add GitHub etc. | `socials` |

### Things to double-check (assumptions I made)
- **Specialization** is shown as "Finance & Marketing" (from the resume headline "Finance & Marketing Internship Candidate"). Change `profile.specialization` if your MBA specialization is named differently.
- The **two Drive links** in the resume were mapped to LinkedIn Learning (first) and EY (second) by their order. Swap them in `certifications` if reversed.
- The "business philosophy", "core values" and "professional interests" copy is a short draft grounded in your resume — rewrite in your own voice.
- The paper's case-study page intentionally contains no findings (none were in the resume). Add the real methodology / results to `caseStudies[1].sections`.

## Contact form

`POST /api/contact` validates (same rules as the browser form), has a honeypot + simple rate limit, and sends mail through [Resend](https://resend.com).
Set in `.env.local` / Vercel:

```
RESEND_API_KEY=...
CONTACT_TO_EMAIL=akhilyuvraj11aug@gmail.com
CONTACT_FROM_EMAIL="Portfolio <onboarding@resend.dev>"   # use a verified domain in production
```
Without a key the form shows a friendly error with a `mailto:` fallback.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com/new](https://vercel.com/new) import the repo (framework auto-detected as Next.js).
3. Add the environment variables above, plus `NEXT_PUBLIC_SITE_URL=https://<your-domain>`.
4. Deploy. Sitemap (`/sitemap.xml`), `robots.txt`, Open Graph image and JSON-LD are generated automatically.

Or via CLI: `npm i -g vercel && vercel --prod`.

## Project structure

```
src/
  app/                 layout, page, template (route transitions), sitemap, robots, OG image,
                       projects/[slug] case-study pages, api/contact
  components/
    effects/           Providers (theme + Lenis), Preloader, Background, ScrollProgress
    layout/            Navbar, Footer, ThemeToggle
    sections/          Hero, About, Education, Experience, Projects, Skills, Achievements,
                       Certifications, Insights, Testimonials, Contact
    case-study/        CaseStudyView, PriceChart (Recharts), WaccDiagram
    ui/                Reveal, SplitText, Counter, Magnetic, Button, TiltCard, Modal, …
  data/portfolio.ts    ← all content
  lib/ hooks/          utilities, validation, Lenis handle, media hooks
```

## Design & motion notes
- Palette per brief (Midnight Navy / Champagne Gold / Royal Blue); light mode uses a darker gold for contrast. Theme switch is a circular reveal (View Transitions API, with graceful fallback).
- Fonts are self-hosted via `@fontsource-variable` (Space Grotesk, Inter, Playfair Display) — no external font requests.
- Heavy effects (particles, cursor spotlight, tilt, magnetic buttons, pinned horizontal case-study track) are **desktop-pointer only**. `prefers-reduced-motion` disables smooth scroll, preloader, particles and long animations.
- Three.js / React Three Fiber was marked optional in the brief and intentionally **not** included to keep the bundle light (home page ≈ 234 kB first load).
