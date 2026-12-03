# CourtFolio — Interactive Multi-User Portfolio & Admin Studio

An interactive, multi-user portfolio platform built with **Next.js App Router**, **Tailwind CSS**, **GSAP ScrollTrigger**, and **Supabase (with automatic zero-config Local Multi-User Mode)**.

## Color System (60-30-10)
- **60% Court Blue (`#0B3B8C` / `#07255B`)**: Hero backdrop, Scroll Pinning stage, Horizontal Project Track, Footer.
- **30% Crisp White (`#FFFFFF` / `#F8FAFC`)**: High-contrast editorial typography, Scoreboard card, About/Contact section, Project cards.
- **10% Bright Yellow (`#FACC15`)**: Primary CTAs, availability indicators, progress bars, and focus highlights.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`:
- `/` — Default featured portfolio (`/u/alex-rivera`)
- `/u/alex-rivera` and `/u/maya-chen` — Multi-user public portfolios
- `/admin` — Multi-user Admin Studio (demo accounts: `alex@courtfelio.dev` / `maya@courtfelio.dev`, password `demo1234`, or register a brand-new isolated account)

## Enabling Production Supabase (Optional)

1. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
2. Execute `supabase/schema.sql` inside your Supabase SQL Editor to create `profiles`, `projects`, and strict Row Level Security (`auth.uid() = user_id`) policies.

## Optimizing Hero Background Video (Storage & Bandwidth)

Keep hero background loops under **300 KB – 1.5 MB** by stripping audio (`-an`), targeting 720p/540p at 24fps, and placing the MOOV atom at the front (`+faststart`):

```bash
# WebM (VP9, smallest size)
ffmpeg -i raw.mp4 -vf "scale=960:-2,fps=24" -t 5 -an -c:v libvpx-vp9 -crf 36 -b:v 0 public/media/court-loop.webm

# MP4 fallback (H.264 + faststart)
ffmpeg -i raw.mp4 -vf "scale=960:-2,fps=24" -t 5 -an -c:v libx264 -crf 30 -movflags +faststart -pix_fmt yuv420p public/media/court-loop.mp4
```
