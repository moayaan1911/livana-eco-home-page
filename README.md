# Livana Eco

<p align="center">
  <img src="./public/icon.png" width="120" alt="Livana Eco Logo">
</p>

<h1 align="center">Livana Eco</h1>
<p align="center">
  <strong>India's Smartest Real Estate Ecosystem</strong>
</p>

<p align="center">
  A technology-enabled rental platform for franchise companies and corporate organisations.
</p>

<p align="center">
  <a href="https://livanaeco.vercel.app/">Live Site</a> ·
  <a href="https://livanaeco.vercel.app/app">The App</a> ·
  <a href="https://apps.apple.com/us/app/livana-eco/id6742744565">App Store</a> ·
  <a href="https://play.google.com/store/apps/details?id=com.LiveInBuddy.livein">Play Store</a> ·
  <a href="https://www.linkedin.com/company/livana-eco/">LinkedIn</a> ·
  <a href="https://www.instagram.com/livanaeco/">Instagram</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14.2.5-black?style=flat&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/TypeScript-5.5.3-blue?style=flat&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind-3.4.6-cyan?style=flat&logo=tailwindcss" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Framer%20Motion-11.3.19-pink?style=flat" alt="Framer Motion">
  <img src="https://img.shields.io/badge/Vercel-Deployed-black?style=flat&logo=vercel" alt="Vercel">
</p>

---

## Table of Contents

- [Overview](#overview)
- [What Livana Eco Does](#what-livana-eco-does)
- [What's on the Site](#whats-on-the-site)
- [Pages](#pages)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [SEO, Metadata & AI Search](#seo-metadata--ai-search)
- [Security, Optimisation & Responsiveness](#security-optimisation--responsiveness)
- [Business Profile](#business-profile)
- [License](#license)

---

## Overview

Livana Eco is the website and platform presence of a **technology-enabled rental platform** that streamlines property rentals for **franchise companies and corporate organisations**.

We provide transparent, efficient lease processing - delivering value to landlords, tenants and corporate clients.

The site is built with a **light purple theme** (primary `#8D51FF`), glassmorphism surfaces, smooth motion, and a mobile-first responsive layout. The home page is **business-first** (services, clients, coverage, partnership), while the consumer app lives on its own `/app` route.

---

## What Livana Eco Does

### Services

| Service | What it means |
|---------|---------------|
| **Tenant Sourcing & Matching** | Pre-vetted, qualified tenants matched to properties |
| **Property Management** | End-to-end upkeep, compliance and coordination |
| **Lease Documentation** | Transparent agreements with full regulatory compliance |
| **Rental Finance** | Flexible solutions reducing tenant deposit burden - zero-deposit finance coming soon |

### Coverage

- **Primary markets:** Mumbai Metropolitan Region and Gujarat, extending to Vapi
- **Property types:** Commercial offices (co-working spaces, professional offices, business centres) and residential (apartments, furnished homes, residential complexes)

### Why Partner With Livana Eco

- **For Franchises** - secure rental solutions with reduced costs and verified tenants enable rapid expansion
- **For Corporate Offices** - simplified workspace sourcing with compliance assurance and flexible lease terms

### Key Features

- Tech-enabled, mobile-first platform
- Fast processing
- Zero-deposit finance (coming soon)
- Verified tenants - pre-screened, creditworthy database
- Compliant leases across all jurisdictions

### Clients

35+ franchise and corporate brands (19 logos shown on the site), including Chaayos, Cashify, Mahindra Logistics, Traya, Flow Matters, Tea Post, The Belgian Waffle Co., Blinkit, Lenskart, Metro Brands, Third Wave Coffee, Wellness Forever, Clove Dental, Theobroma, Orange Health Labs, Indriya by Aditya Birla, Bloom S.G. Highway, Palmonas and Shubham.

---

## What's on the Site

| Section | Description |
|---------|-------------|
| **Hero** | Headline, "Partner with us" + "Check out our app" CTAs, and a live lease pipeline card |
| **Clients** | Two-row rotating logo marquee of 19 brands |
| **Services** | Four service cards (sourcing, management, documentation, finance) |
| **Why Partner** | Two cards: For Franchises / For Corporate Offices |
| **Brokers & Landlords** | Six benefit cards for supply-side partners |
| **Reviews** | Auto-scrolling tenant testimonials |
| **Contact** | Phone, LinkedIn and app links |
| **Footer** | Legal links, Instagram, and a "Built by moayaan.eth" credit |

The app page (`/app`) carries the consumer side: app hero with the walkthrough video, problem statement, screenshots, tenant feature cards and reviews.

---

## Pages

| Page | Path | Description |
|------|------|-------------|
| **Home** | `/` | Business landing page (services, clients, why partner, reviews, contact) |
| **App** | `/app` | Consumer app page - walkthrough, screenshots, features, reviews |
| **FAQ** | `/faq` | Frequently asked questions |
| **Privacy** | `/privacy` | Privacy policy |
| **Terms** | `/terms` | Terms and conditions |
| **Support** | `/support` | WhatsApp + LinkedIn contact |
| **OG Preview** | `/og` | Open Graph image preview (noindex) |
| **Sitemap** | `/sitemap.xml` | Auto-generated sitemap |
| **Robots** | `/robots.txt` | Crawler rules |
| **llms.txt / ai.txt** | `/llms.txt`, `/ai.txt` | AI answer-engine guidance |

---

## Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Next.js | 14.2.5 | React framework (App Router) |
| TypeScript | 5.5.3 | Type safety |
| Tailwind CSS | 3.4.6 | Utility-first styling |
| Framer Motion | 11.3.19 | Animations |
| Lucide React | 0.408.0 | Icons |
| Sharp | 0.34.5 | Image optimisation |
| @vercel/analytics | 2.0.1 | Privacy-friendly page analytics |

---

## Project Structure

```
livana-eco/
├── app/                          # Next.js App Router
│   ├── app/
│   │   └── page.tsx              # /app - consumer app page
│   ├── faq/page.tsx              # FAQ page
│   ├── og/
│   │   ├── layout.tsx            # noindex metadata for the preview
│   │   └── page.tsx              # OG image preview
│   ├── privacy/page.tsx          # Privacy policy
│   ├── support/page.tsx          # Support page
│   ├── terms/page.tsx            # Terms and conditions
│   ├── globals.css               # Global styles, gradients, marquee, reduced motion
│   ├── layout.tsx                # Root layout: metadata, next/font Inter, JSON-LD
│   ├── opengraph-image.tsx       # Auto-generated OG image (1200x630)
│   ├── twitter-image.tsx         # Twitter card image
│   ├── page.tsx                  # Home page
│   ├── robots.txt                # Crawler rules
│   └── sitemap.ts                # SEO sitemap
│
├── components/
│   ├── Navbar.tsx                # Logo + Contact Us + Check out our app
│   ├── Hero.tsx                  # Home hero with lease pipeline card
│   ├── Clients.tsx               # Logo marquee (19 brands)
│   ├── Services.tsx              # 4 service cards
│   ├── WhyPartner.tsx            # Franchises / corporate offices
│   ├── BrokersSection.tsx        # Brokers & landlords
│   ├── Testimonials.tsx          # Scrolling reviews
│   ├── ContactCTA.tsx            # Phone + LinkedIn + app CTA
│   ├── AppHero.tsx               # App hero with phone mockup + video
│   ├── Problem.tsx               # Renter pain points
│   ├── Screenshots.tsx           # App screenshot marquee
│   ├── TenantsSection.tsx        # 6 tenant feature cards
│   ├── PhoneMockup.tsx           # iPhone frame component
│   └── Footer.tsx                # Links + built-by credit
│
├── lib/
│   └── seo.ts                    # Per-page canonical, Open Graph, Twitter helper
│
├── public/
│   ├── icon.webp                 # Favicon / logo (480x480)
│   ├── icon.png                  # Apple touch icon / manifest icon (480x480)
│   ├── logos/*.webp              # 19 client logos (optimised webp)
│   ├── screenshot-1..4.webp      # App screenshots
│   ├── manifest.json             # PWA manifest
│   ├── llms.txt                  # AI answer-engine summary
│   └── ai.txt                    # AI crawler guidance
│
├── Livana_Eco_Business_Profile.pdf  # Company profile (business source of truth)
├── next.config.js                # Security headers, CSP, image formats
├── tailwind.config.js            # Theme, fonts, animations
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
npm run start
```

### Deploy

```bash
vercel --prod
```

---

## SEO, Metadata & AI Search

- **Titles & descriptions** - business-first (franchise companies and corporate offices), app page has its own
- **Canonical URLs** - defined per page (`/`, `/app`, `/faq`, `/terms`, `/privacy`, `/support`)
- **Open Graph + Twitter cards** - per page, with the generated `1200x630` image
- **JSON-LD** - Organization, WebSite, WebPage, Service and SoftwareApplication (the app), incl. Instagram in `sameAs`
- **Sitemap** - `/sitemap.xml` lists the public pages only
- **Robots** - allows search engines and AI crawlers (ChatGPT, Claude, Perplexity, Google-Extended, Bytespider, Baiduspider, Kimi, Qwen, Zhipu)
- **AI search files** - `/llms.txt` and `/ai.txt`
- **App links** - iOS App Store + Google Play (iOS universal links / Android intent)
- **Manifest** - name, description, theme colour, 480x480 icons

---

## Security, Optimisation & Responsiveness

### Security

- Content Security Policy plus `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` and HSTS set in `next.config.js`
- `poweredByHeader: false` (no `X-Powered-By`)
- External links carry `rel="noopener noreferrer"`; the YouTube embed uses `youtube-nocookie.com`
- No API routes, no server secrets, no `dangerouslySetInnerHTML` except the JSON-LD block (escaped)
- `.env*` files ignored by git

### Optimisation

- Fonts self-hosted through `next/font` (Inter) - no render-blocking Google Fonts request
- `next/image` everywhere, AVIF/WebP output, `sizes` hints on logos and screenshots
- Client logo PNG masters replaced by cropped, compressed WebP (9.1 MB of source images reduced to ~130 KB of delivered logos)
- Duplicate icon files removed - one WebP (`icon.webp`) and one PNG (`icon.png`)
- Marquee loops are seamless (translate by exactly one copy)
- `prefers-reduced-motion` stops marquee, transitions and smooth scroll
- `scroll-padding-top` keeps anchor targets clear of the fixed navbar

### Responsiveness

- Checked at 390, 768, 1024, 1440 and 1920 px on `/`, `/app`, `/faq`, `/privacy`, `/terms`, `/support`
- Zero horizontal overflow on every page at every width
- Header collapses to a menu with the same two actions (Contact Us / Check out our app) below `md`

---

## Business Profile

`Livana_Eco_Business_Profile.pdf` in the repo root is the company profile and the source for the business copy on the site: services, coverage, property types, key features, why-partner messaging and the client list.

---

## License

Copyright (c) 2026 Livana Eco. All rights reserved.
