# Agent Rules & Guardrails — Evminov Spine Systems (`evminovusa.com`)

## 1. Brand, Legal & Regulatory Guardrails (STRICT)
- **Canonical Domain:** Always use `https://evminovusa.com` with trailing slashes on page routes. NEVER output `apex-root.com` or staging URLs.
- **Forbidden Product Name:** NEVER write `"BackBrush"` or `"BACKBRUSH"`. Always refer to **Evminov Spine Decompression Board** / **Evminov Board**.
- **US Product Classification (FDA/FTC/CBP Compliance):** Evminov boards are classified as **General Wellness & Spine Conditioning Equipment (HTS 9506.91.0030)**.
  - NEVER claim `"FDA Listed Class I Medical Device"`, `"FDA approved"`, `"HIPAA-Compliant"`, or `"ISO 13485"` unless formal US FDA Establishment Registration and legal clearance are verified.
  - Always clarify that HSA/FSA pre-tax reimbursement (~25–35% savings) requires a Letter of Medical Necessity (LMN) from the buyer's healthcare provider and plan approval.
- **Single Source of Truth Contact Info (NAP):**
  - Phone: `+1 (747) 306-0140` (`tel:+17473060140`) — NEVER write fake `555` phone numbers.
  - Email: `support@evminovusa.com` / `orders@evminovusa.com` — NEVER write `@gmail.com`.
  - US Hub Address: `4525 San Fernando Rd, Unit H, Glendale, CA 91204, USA`.
- **Single Source of Truth Pricing (USD / CAD):**
  - **USA (`evminovusa.com`, USD):**
    - 3-Piece Folding (230–245 cm, ONLY 3-piece panels, Light/Dark): Standard 26 cm `$480` Direct from Ukraine / `$595` Express • Reinforced Wide 30 cm (>100 kg / 330 lbs) `$510` Direct / `$630` Express.
    - 2-Piece Folding ("Spine Toothbrush", ONLY 2-piece panels, Light/Dark): Standard 26 cm `$455` Direct / `$565` Express • Reinforced Wide 30 cm `$495` Direct / `$595` Express.
    - Official Accessories (USD): 4-Piece Ladder Stand `$275` • Mounting Hooks `$35` • 2-Bag Case Set (3-Piece) `$105` • Single Case Bag (2-Piece) `$105` • 2-Piece Wall Protection Panel `$155` (26 cm) / `$175` (30 cm).
  - **Canada (`evminovcanada.com`, CAD):**
    - 3-Piece Folding (230–245 cm, ONLY 3-piece panels, Light/Dark): Standard 26 cm `$635` Direct / `$777` Express CAD • Reinforced Wide 30 cm `$735` Direct / `$835` Express CAD.
    - 2-Piece Folding ("Spine Toothbrush", ONLY 2-piece panels, Light/Dark): Standard 26 cm `$620` Direct / `$770` Express CAD • Reinforced Wide 30 cm `$705` Direct / `$830` Express CAD.
    - Official Accessories (CAD): 4-Piece Ladder Stand `$395` • Mounting Hooks `$50` • 2-Bag Case Set (3-Piece) `$150` • Single Case Bag (2-Piece) `$150` • 2-Piece Wall Protection Panel `$220` (26 cm) / `$250` (30 cm).
  - NEVER show European `180€` prices or stale `$349` / `$435` / `$445` / `$475` / `$520` / `$615` / `$640` / `$660` prices.
- **No Placeholder Media or Fake Checkout:**
  - NEVER use Rickroll (`dQw4w9WgXcQ`) or broken video IDs. Only use verified `@evminoviusa` IDs (`GDLVNWynWF0`, `fP-biAHusGs`) via `LiteYouTube`.
  - NEVER collect raw card numbers in DOM inputs or expose `Test: 4242` mock forms in production.

## 2. Multilingual Parity (5 Languages)
- Default root `/`: **English (`en-US`, `x-default`)** — no `/en/` prefix.
- Prefixed locales: `/es/` (`es-US`), `/fr/` (`fr-CA`), `/uk/` (`uk-UA`), `/ru/` (`ru`).
- Whenever updating navigation, CTAs, or dictionary strings in `src/i18n/dictionaries.ts`, update ALL 5 locales together.

## 3. Quality Gates Before Deploy
- `npm run typecheck` (`tsc --noEmit`)
- `npm test` (Vitest suite)
- `npm run build` (`next build --webpack && next-image-export-optimizer`)
- `npm run verify:seo` (`node scripts/verify-seo-indexers.mjs`)
