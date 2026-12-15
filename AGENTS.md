# AGENTS.md — photo

Photography portfolio (photo.mimstudiospro.com), ported verbatim
from the main site's `/photography` page: same structure, copy, and
galleries. Never invent names, captions, or copy; the "Coming soon"
sections stay as they are until the owner fills them in.

- Stack: Vite + React 19 + TypeScript + Tailwind v4, single page,
  relative base `./`. Scripts: `npm run dev`, `npm run build`,
  `npm test` (vitest), `npm run lint` (oxlint).
- Deployed to GitHub Pages; the custom domain is registered via the
  Pages API `cname` after DNS is set — a CNAME file alone does not
  register it for workflow builds.
- Sign-in is optional and nothing is gated: existing
  mimstudiospro.com accounts sign in against the main Supabase
  project. Publishable key only, via `.env` locally (from
  `.env.example`) and repo secrets in CI — never a secret key.
  Without them the portfolio still loads with sign-in shown as not
  connected; keep that path.
- Artwork and photographs are shown as provided; do not crop,
  recolor, or substitute images. The Fine Art store lives on the
  main site and is linked, not duplicated here.

<!-- mim-forge:start — shared section managed by mim-forge/setup.sh; edits inside are overwritten on re-run -->
# AGENTS.md — mimstudiospro shared conventions

Source of truth for every AI agent (Muse, Codex, Gemini, Muse)
working on mimstudiospro projects. Per-tool files in `.claude/`, `.codex/`,
`.gemini/` point here; per-app detail lives in `apps/`.

## How work gets done

- **One thing at a time.** Finish the current item, report it done or
  blocked, only then start the next. Park new ideas visibly; don't start
  them mid-task.
- **Execute, don't hand over homework.** No manual diffs/SQL for the owner
  to apply. Do the work directly.
- **Make it simpler.** Fewest steps, fewest approval cards. Batch GitHub
  writes into one push per commit; large sets use a snapshot push with a
  paths file (single CLI argument caps at 128KB).
- **Verify before claiming.** Check the live repo, schema, site, or store
  listing before saying something is missing, shipped, or safe. Re-derive
  numbers; don't trust stale local trees — re-sync from main first.
- **Verify after shipping.** Confirm the deployed version on the live site.
  Deploys may precede sync; a second deploy is routinely needed.
- **CI is the gate.** No merge/deploy until checks are green. Translate CI
  failures plainly: what failed, whether anything live is broken, whose
  change caused it.
- **Approval cards:** do all prechecks first, fire cards only while the
  owner is actively watching, say the moment one is up. If a card expires,
  stop and re-fire only when they're watching again.
- **Sign-in:** "Continue as" / saved login first, always. Never ask for a
  password when a saved login exists.

## Licensing

- Other projects are **patterns-only inspiration**: own code, own copy,
  own art, own translations. Check the license before borrowing anything;
  non-commercial licenses (e.g. CC BY-NC) mean no code/strings/art reuse.
- Reference sites (e.g. jw.org for language lists/terminology) are for
  naming/reference only, never copied content.
- Known reference repos and their licenses live in `references/`
  (e.g. `references/levifrosty-repos.md`): MIT code reuse requires
  preserved copyright/license attribution in the using repo;
  CC BY-NC (witness-work) is patterns-only, never code/strings/art;
  unlicensed repos are structure-only. Check there before borrowing.

## CongHub specifics

- **Never ask Lovable's chat to edit CongHub code or fix migrations.**
  Code goes through GitHub pushes; Lovable pulls main and deploys.
- Personal-first product. Admins can approve their own volunteer reports —
  never add a self-approval block.
- No placements/video-showings tracking. Whole hours only for new
  field-service entries. App icon never changes.
- State language coverage honestly (core strings + English fallback).

## Secrets

- Never commit secrets, tokens, passwords, or personal data. Templates in
  this repo are placeholders only.
<!-- mim-forge:end -->
