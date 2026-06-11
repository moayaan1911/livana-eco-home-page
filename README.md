# Livana Eco

<p align="center">
  <img src="./app/icon.webp" width="120" alt="Livana Eco Logo">
</p>

<h1 align="center">Livana Eco</h1>
<p align="center">
  <strong>India's Smartest Rental Ecosystem</strong>
</p>

<p align="center">
  <a href="https://livanaeco.vercel.app/">Live Site</a> ·
  <a href="https://apps.apple.com/us/app/livana-eco/id6742744565">App Store</a> ·
  <a href="https://play.google.com/store/apps/details?id=com.LiveInBuddy.livein">Play Store</a> ·
  <a href="https://www.linkedin.com/company/livana-eco/">LinkedIn</a>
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
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [SEO & Meta](#seo--meta)
- [Pages](#pages)
- [License](#license)

---

## Overview

Livana Eco is a Next.js landing page for India's smartest rental ecosystem. It connects 65M+ tenants with verified listings, compatible roommates, and trusted property brokers.

The site is built with a **light purple theme** (primary `#8D51FF`), featuring glassmorphism, smooth animations, and a mobile-first responsive design.

---

## Features

### Sections

| Section | Description |
|---------|-------------|
| **Hero** | Big headline, app store buttons, animated iPhone mockup with YouTube embed |
| **Problem** | Pain points renters face (broker fraud, fake listings, etc.) |
| **Screenshots** | Marquee of app screenshots showing the product |
| **Testimonials** | Auto-scrolling user reviews with star ratings |
| **Tenant Features** | 6 feature cards (Find Rooms, Roommates, List Space, Messaging, Community, Vibe) |
| **Broker Section** | Info for property brokers |
| **Footer** | FAQ, Privacy, Support links |

### Pages

| Page | Path | Description |
|------|------|-------------|
| **Home** | `/` | Main landing page |
| **FAQ** | `/faq` | 8 frequently asked questions |
| **Privacy** | `/privacy` | Privacy policy |
| **Support** | `/support` | WhatsApp + LinkedIn contact |
| **OG Preview** | `/og` | Preview the Open Graph image |
| **Sitemap** | `/sitemap.xml` | Auto-generated SEO sitemap |
| **Robots** | `/robots.txt` | Crawler rules |

### Special Features

- **Vibe** - A unique flirty way to show interest in living with someone
- **Animated Testimonials** - Two rows scrolling in opposite directions
- **iPhone Mockup** - Embedded YouTube demo inside a realistic phone frame
- **JSON-LD** - Full structured data for SEO (Organization, WebSite, WebPage, SoftwareApplication)
- **Open Graph + Twitter Cards** - Auto-generated OG images

---

## Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Next.js | 14.2.5 | React framework (App Router) |
| TypeScript | 5.5.3 | Type safety |
| Tailwind CSS | 3.4.6 | Utility-first styling |
| Framer Motion | 11.3.19 | Animations |
| Lucide React | 0.408.0 | Icons |
| Sharp | 0.34.5 | Image optimization |

---

## Project Structure

```
livana-eco/
├── app/                          # Next.js App Router
│   ├── faq/
│   │   └── page.tsx              # FAQ page
│   ├── og/
│   │   └── page.tsx              # OG image preview
│   ├── privacy/
│   │   └── page.tsx              # Privacy policy
│   ├── support/
│   │   └── page.tsx              # Support page
│   ├── globals.css               # Global styles + custom utilities
│   ├── layout.tsx                # Root layout with SEO metadata
│   ├── opengraph-image.tsx       # Auto-generated OG image (1200x630)
│   ├── page.tsx                  # Home page (landing)
│   ├── robots.txt                # Crawler rules
│   ├── sitemap.ts                # SEO sitemap
│   └── twitter-image.tsx         # Twitter card image
│
├── components/                   # React components
│   ├── BrokersSection.tsx        # Broker info section
│   ├── Footer.tsx                # Site footer
│   ├── Hero.tsx                  # Hero section with phone mockup
│   ├── Navbar.tsx                # Navigation bar
│   ├── PhoneMockup.tsx           # iPhone frame component
│   ├── Problem.tsx               # Problem statement section
│   ├── Screenshots.tsx           # Screenshot marquee
│   ├── TenantsSection.tsx        # 6 feature cards
│   └── Testimonials.tsx          # Scrolling testimonials
│
├── lib/                          # Utilities
│
├── public/                       # Static assets
│   ├── icon.webp                 # Site icon
│   ├── apple-icon.webp           # Apple touch icon
│   └── screenshot-*.webp         # App screenshots
│
├── .gitignore                    # Git ignore rules
├── next.config.js                # Next.js config
├── package.json                  # Dependencies
├── postcss.config.js             # PostCSS config
├── tailwind.config.js            # Tailwind theme
└── tsconfig.json                 # TypeScript config
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Install

```bash
cd livana-eco
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
```

### Deploy

```bash
vercel --prod
```

---

## SEO & Meta

The site is fully optimized for search engines and social sharing:

- **Canonical URL**: `https://livanaeco.vercel.app`
- **Open Graph**: Facebook, LinkedIn, WhatsApp preview
- **Twitter Cards**: Large image summary
- **JSON-LD**: Organization, WebSite, WebPage, SoftwareApplication
- **Sitemap**: `/sitemap.xml` with all pages
- **Robots**: Allow all, AI crawlers included
- **App Links**: iOS App Store + Google Play Store

---

## License

Copyright (c) 2026 Livana Eco. All rights reserved.
