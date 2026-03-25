# CLAUDE.md — randomorium/mildly-cursed

## What this is

The Department of Mild Inconveniences — a fake government bureau that issues official curse certificates. Enter a name, receive a beautifully formatted bureaucratic document cursing that person with a hilariously specific, relatable mild inconvenience.

## The hat hook

"The Department recommends a protective hat. Results not guaranteed."

## Author

harry

## Key files

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | The entire app — input form + certificate reveal |
| `src/data/curses.ts` | 50+ mild inconveniences with severity ratings |
| `src/components/HatBanner.tsx` | Shop link — customized for this app |
| `src/app/layout.tsx` | Root layout — metadata, analytics |
| `src/app/globals.css` | Certificate styling, animations |

## Stack

- Next.js 16 (App Router, TypeScript, Tailwind CSS 4)
- Vercel hosting (subdomain: `mildly-cursed.randomorium.ai`)
- Vercel Analytics (pre-wired)
- No AI, no API keys — curses are deterministic from name hash

## Delight moment

The reveal of the bureaucratic certificate with a specific, relatable curse. "We apologize for any convenience this may cause."

## Rules

1. **HatBanner stays.** Customized copy but same destination.
2. **Same name = same curse.** Deterministic hashing. This makes it shareable — "try YOUR name."
3. **Mobile first.** Certificate must be screenshot-worthy on a phone screen.
4. **Brand voice.** Dry bureaucratic tone. The Department is polite, formal, and slightly apologetic.
