# Atmos Design System

Dark-first Telegram theme marketplace. Visuals lead. Neutral chrome. Accent is reserved for Apply and Creator CTAs.

## Product
- Type: Entertainment + creator SaaS
- Audience: People browsing Telegram looks; designers who publish palettes
- Stack: Next.js App Router, Tailwind v4, Lucide

## Style
- Cinematic dark gallery, content-first
- Card radius 16px, hairline borders `rgba(255,255,255,0.08)`
- Background gradient `#0a0a0f` → `#050506` (never pure `#000`)
- Motion 180–280ms, `cubic-bezier(0.16, 1, 0.3, 1)`
- Respect `prefers-reduced-motion`

## Color
| Role | Hex |
|------|-----|
| Primary | `#7C3AED` |
| On primary | `#FFFFFF` |
| Secondary | `#EC4899` |
| Telegram / Apply CTA | `#2AABEE` |
| Background | `#0a0a0f` |
| Elevated | `#12121a` |
| Foreground | `#F4F4F7` |
| Muted | `#8A8F98` |
| Border | `rgba(255,255,255,0.08)` |
| Destructive | `#DC2626` |

## Typography
- Headings: Outfit
- Body: Poppins
- Base 16px, line-height 1.55, heading tracking tight

## Layout
- Mobile-first: 375 / 768 / 1024 / 1440
- Content max `80rem`
- Touch targets ≥ 44px
- One primary CTA per screen (Apply on theme pages)

## Anti-patterns
- No emoji as icons
- Do not copy third-party fandom art or theme names
- Hover is enhancement only — every action works on tap
