# [RJ] — Rajnish Jha · Personal Portfolio

> A handcrafted, single-page portfolio for Rajnish Jha — built with pure HTML, CSS, and JavaScript. No frameworks, no build tools, no dependencies beyond icon and font CDNs.

**Live Site →** [jha-rajnish.github.io](https://jha-rajnish.github.io)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Pages](#pages)
- [File Structure](#file-structure)
- [Tech Stack](#tech-stack)
- [Theme System](#theme-system)
- [How to Customize](#how-to-customize)
- [Adding a New Project](#adding-a-new-project)
- [Adding a New Certificate](#adding-a-new-certificate)
- [Updating Work Experience](#updating-work-experience)
- [Deployment](#deployment)
- [Browser Support](#browser-support)
- [License](#license)

---

## Overview

This is a fully responsive personal portfolio website designed to showcase professional experience, projects, certifications, awards, and contact information. It is intentionally built without any JavaScript framework — everything runs on vanilla HTML, CSS, and JS — keeping it fast, lightweight, and easy to maintain.

The design follows a dark-first editorial aesthetic with a teal accent color (`#00ffd2`), monospace typography for technical labels, and serif display fonts for headings. A complete light theme is also included and persists across sessions via `sessionStorage`.

---

## Features

- **Dark / Light mode toggle** — Sun/moon icon swap animation, theme persists on reload via `sessionStorage`, no flash on page load thanks to an inline script in `<head>`
- **Animated particle canvas** — Floating teal particles with connecting lines, color adapts to the active theme
- **Typing animation** — Cycles through multiple role titles with a blinking cursor
- **Page-based navigation** — Five sections (About, Resume, Portfolio, Additional, Contact) rendered as SPA-style pages with fade-in transitions
- **Auto-calculated stats** — Years of experience, project count, and certificate count are all computed dynamically from the data in `script.js` and the DOM
- **Testimonials carousel** — Auto-advances every 5 seconds, supports manual dot/arrow navigation, truncates long quotes with a tap-to-expand modal
- **Portfolio filter** — Filter projects by category (All / Data Engineering / Data Analysis) with animated transitions
- **Skill bar animations** — Triggered by IntersectionObserver when the Resume page is visited
- **Contact form** — Sends submissions to a Google Apps Script endpoint via `fetch`
- **Cursor glow** — Subtle radial gradient that follows the mouse on desktop
- **Fully responsive** — Breakpoints at 600px, 900px, 1024px, 1250px, 1440px, 1920px, and 2560px
- **Mobile bottom navigation** — Fixed bottom nav replaces the top nav links on small screens
- **Noise overlay + glassmorphism** — Subtle texture layer and frosted-glass nav bar

---

## Pages

| Page | Description |
|------|-------------|
| **About** | Hero section with name, role, bio, social links, stat cards, "What I Do" service cards, testimonials carousel, and certifications scroll |
| **Resume** | Work experience timeline, education, language proficiency bars, and animated skill bars |
| **Portfolio** | Filterable masonry grid of project tiles with hover overlays linking to live project pages |
| **Additional** | Awards & recognitions cards and volunteer experience list |
| **Contact** | Contact details, social links, and a working message form |

---

## File Structure

```
portfolio/
├── index.html          # All markup — five page sections in one file
├── css/
│   └── style.css       # All styles — dark & light themes, responsive breakpoints
├── js/
│   └── script.js       # All behaviour — nav, particles, typing, carousel, form
├── assets/
│   ├── avatar/         # Profile photo and testimonial author photos
│   ├── certificates/   # Certificate badge images
│   ├── icon/           # Favicon, service card icons
│   └── portfolio/      # Project thumbnail images
└── README.md
```

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Markup | HTML5 |
| Styles | CSS3 — custom properties, grid, flexbox, animations |
| Behaviour | Vanilla JavaScript (ES2020+) |
| Icons | [Ionicons 7](https://ionic.io/ionicons) via CDN |
| Fonts | [Google Fonts](https://fonts.google.com) — Space Mono, DM Sans |
| Analytics | Google Tag Manager + Google Analytics 4 |
| Form backend | Google Apps Script |
| Hosting | GitHub Pages |

---

## Theme System

Themes are driven entirely by CSS custom properties. The `data-theme` attribute is set on the `<html>` element.

```
<script>
  (function () {
    var t = sessionStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', t);
  })();
</script>
```

### Dark theme tokens (`:root`)

| Token | Value | Purpose |
|-------|-------|---------|
| `--bg` | `#050508` | Page background |
| `--bg-card` | `#0e0e16` | Card backgrounds |
| `--accent` | `#00ffd2` | Neon teal — highlights, borders, icons |
| `--text` | `#e8e8f0` | Primary text |
| `--text-2` | `#9090b0` | Secondary text |
| `--muted` | `#555570` | Disabled / placeholder text |

### Light theme tokens (`html[data-theme='light']`)

| Token | Value | Purpose |
|-------|-------|---------|
| `--bg` | `#f5f7fb` | Cool white background |
| `--bg-card` | `#ffffff` | Pure white cards |
| `--accent` | `#00aa98` | Muted teal — readable on white |
| `--text` | `#0a0a16` | Near-black primary text |
| `--text-2` | `#363654` | Cool slate secondary text |
| `--muted` | `#7070a0` | Slate muted text |

---

## How to Customize

### Change name or bio

Open `index.html` and edit the hero section directly. The hero name, bio paragraph, and role typing list are all plain HTML/JS — no config file needed.

To update the typing roles list, open `script.js` and edit the `typingTexts` array:

```js
const typingTexts = [
  'IT Professional',
  'Azure Data Engineer',
  'Decision Scientist',
  'PySpark Developer',
  // add or remove roles here
];
```

### Update social links

Search for `linkedin.com/in/jharajnish` in `index.html` — all three social blocks (nav, hero, contact) use the same URLs. Replace with your own profiles.

### Change the accent color

To change the dark theme accent, update `--accent` in `:root` inside `style.css`. To change the light theme accent, update `--accent` inside `html[data-theme='light']`. Also update the matching hardcoded `rgba(r, g, b, ...)` values used in hover shadows throughout the file — search for `rgba(0, 170, 152` and `rgba(0, 255, 210` to find them all.

---

## Adding a New Project

1. Add a thumbnail image to `assets/portfolio/`
2. Add a new `<a>` tile inside `#projectsGrid` in `index.html`:

```html
<a
  href="https://your-project-url.com"
  target="_blank"
  class="project-tile"
  data-category="data engineering"
>
  <img src="./assets/portfolio/Your_Project.jpg" alt="Your Project" />
  <div class="project-overlay">
    <span class="project-tag">Data Engineering</span>
    <h3>Your Project Title</h3>
    <span class="project-link">View Project →</span>
  </div>
</a>
```

`data-category` must be one of: `data engineering` or `data analysis` (lowercase) to work with the filter bar. The project count on the About page stat card updates automatically.

---

## Adding a New Certificate

1. Add the certificate badge image to `assets/certificates/`
2. Add a new `<a>` inside `.certs-inner` in `index.html`:

```html
<a href="https://credential-url" target="_blank" class="cert-item">
  <img src="./assets/certificates/Your_Cert.png" alt="Your Cert Name" />
  <span>Your Cert Name</span>
</a>
```

The certificate count on the About page stat card updates automatically.

---

## Updating Work Experience

All experience data lives in one place in `script.js` — the `experienceData` array:

```js
const experienceData = [
  {
    company: 'Company Name',
    role: 'Role Name',
    email: 'name@company.com',
    startDate: 'YYYY-MM-DD',
    endDate: null,             // null = Present
    type: 'Full-Time • On-site',
    location: 'City, State, Country',
  },
  // previous roles below...
];
```

Updating this array automatically updates:
- The hero tag (current role + company)
- The experience timeline dates, type, and location on the Resume page
- The years of experience stat card on the About page
- The company name, email, and location on the Contact page

The first item in the array is always treated as the current role.

---

## Deployment

The site is hosted on **GitHub Pages** and deploys automatically from the `main` branch.

To run locally, simply open `index.html` in any browser — no build step or local server required. For the contact form to work, the Google Apps Script endpoint must be accessible (it will not work if offline).

---

## Browser Support

| Browser | Support |
|---------|---------|
| Chrome / Edge | ✅ Full |
| Firefox | ✅ Full |
| Safari (iOS + macOS) | ✅ Full |
| Samsung Internet | ✅ Full |

Requires a browser that supports CSS custom properties, CSS Grid, and `IntersectionObserver` — all modern browsers since 2018.

---

## License

© Rajnish Jha, India. All Rights Reserved.

This codebase is personal and not open-sourced. Do not copy, redistribute, or use any part of this project — including design, code, or assets — without explicit written permission from the author.