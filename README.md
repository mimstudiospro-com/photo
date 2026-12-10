# photo

Photography by Hiram — white sand dunes, Valencia, and portraits
(photo.mimstudiospro.com).

Hiram's photography portfolio, moved off mimstudiospro.com onto its own
subdomain. The page is ported verbatim from the main site's /photography
page (same structure, copy, and galleries — no invented names, captions,
or copy).

- Hero: Atomic Catastrophe plate No. 3 — The Physicist (grayscale).
- Work: plates No. 1, No. 2, No. 7 (grayscale) + "See Atomic Catastrophe"
  (links to the Fine Art store on mimstudiospro.com).
- New work: 49 photographs in 4 galleries, in color — white sand dunes
  (6), Valencia streets & facades (16), Valencia from the tower (14),
  portraits (13).
- About, Skills, Education, Writing, Speaking — "Coming soon" until
  Hiram fills them in, exactly as on the original page.

Stack: Vite 8 + React 19 + TypeScript + Tailwind v4, single page,
relative base `./`. Deployed to GitHub Pages; the custom domain
photo.mimstudiospro.com is registered via the Pages API `cname` after
DNS is set (the CNAME file alone does not register it for workflow
builds).

Sign-in is optional and nothing is gated: the header account control
signs existing mimstudiospro.com accounts in (Google, or email +
password) against the main Supabase project
(freqksgnswajwhfbubec), the same account system as the main site,
Sabor, and GOAT Debate. Copy `.env.example` to `.env` for local dev;
in CI the values come from the `VITE_SUPABASE_URL` /
`VITE_SUPABASE_PUBLISHABLE_KEY` repo secrets (publishable key only,
never a secret key). Without them the portfolio still loads, with
sign-in shown as not connected.
