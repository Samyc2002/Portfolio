# Samriddha Chattopadhyay — Portfolio

A recruiter-first personal site for Samriddha Chattopadhyay, a full-stack engineer at PayPal. The page tells the story in one scroll: what I build, where I have worked, what I have shipped, and how to get in touch.

## Stack

- **Next.js 15** with the App Router
- **React 19**
- **Tailwind CSS 3** with custom design tokens
- **Framer Motion** for entrance, scroll, and interaction animation
- **Lucide** icons and **Sonner** toasts
- **Medium RSS** for the writing section

## What is on the page

1. **Hero** with masked type reveals, a pointer spotlight, a tilting portrait card, and floating detail chips.
2. **Stats strip** with counters that run when the section enters view.
3. **About** with a sticky profile rail, working principles, and a grouped toolkit.
4. **Experience** with animated company tabs, an expanding detail panel, and education, awards, and leadership cards.
5. **Projects** as a bento grid with hover depth and links to GitHub.
6. **Writing** with live Medium articles and a designed fallback if the feed is unavailable.
7. **Contact** with a copy-to-clipboard email, résumé download, local IST clock, and social links.

The layout respects `prefers-reduced-motion`, keeps native keyboard focus, and ships a skip link.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev     # local development with Turbopack
npm run build   # production build
npm run start   # serve the production build
npm run lint    # lint the project
```

## Project structure

```text
app/
  layout.js               metadata, fonts, JSON-LD, shell
  page.js                 section composition
  globals.css             tokens, texture, reduced-motion rules
components/
  site/                   redesigned portfolio sections
    hero.jsx
    about.jsx
    experience.jsx
    projects.jsx
    writing.jsx
    contact.jsx
    navbar.jsx
    footer.jsx
    reveal.jsx            shared scroll-reveal primitives
    magnetic.jsx          magnetic hover wrapper
    tilt.jsx              3D portrait tilt
    counter.jsx           in-view counter
  ui/                     existing shadcn-style primitives
lib/
  data.js                 profile, experience, projects, stats, skills
public/
  avatar.png              portrait
  Samriddha_Chattopadhyay_2025.pdf
```

## Editing content

Most copy and data live in `lib/data.js`. Update the `profile`, `stats`, `skillGroups`, `projects`, and experience arrays there. Replace `public/avatar.png` to change the portrait, and replace the PDF to update the résumé.

Section copy lives in the matching component under `components/site/`.

## Writing feed

`components/site/writing.jsx` reads the public Medium feed through `api.rss2json.com`. If the request fails, the section shows a fallback card that links to Medium, so the page never breaks.

## Deployment

The site builds as a static page and deploys to Vercel without extra configuration. Run `npm run build` before shipping.

Built with Next.js, Tailwind CSS, and Framer Motion.
