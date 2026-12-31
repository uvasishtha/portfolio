# Urvi's Workshop

## Creative direction
Build a professional portfolio with the warmth of a handcrafted 16-bit game world. Keep it colorful, personal, and coherent without turning it into a game. The home page must expose navigation and portfolio links immediately.

## Design tokens
- Honey wood `#A66B42`; vanilla parchment `#FFF1D2`; strawberry `#F26D85`; sunshine `#F9D65C`; meadow `#79BA65`; sky `#79C9E8`; lavender `#B39AE6`; chocolate `#65432D`.
- Headings/navigation: Pixelify Sans. Interface labels: VT323. Body: Nunito.
- Use square stepped edges, restrained pixel borders, warm shadows, and parchment surfaces. Avoid glass effects, generic gradients, emoji art, and excessive rounded cards.
- Author all visual artwork directly in code with Canvas, SVG, CSS, or pixel primitives. Do not use AI-generated artwork or image assets. Product screenshots may be used only as authentic source material for that product.

## Architecture
- Next.js App Router + TypeScript + Tailwind.
- React owns accessible content, navigation, and state. Canvas is an enhancement and never contains essential content.
- Keep Canvas rendering logic in `src/engine`, scene setup in `src/scenes`, reusable UI in `src/components`, and factual portfolio content in `src/content`.
- Prefer small reusable rendering features with cleanup, reduced-motion support, visibility pausing, and accessible explanatory text.
- Do not invent work history, metrics, testimonials, or case-study findings. Cite only verified content from the user's provided materials or linked sources.

## Quality requirements
- Responsive layouts, keyboard navigation, visible focus, readable contrast, reduced motion, no autoplay audio, no forced loading screen, and no horizontal overflow.
- Preserve a static scene when Canvas is unavailable. Verify desktop and mobile layout, typecheck, lint, and production build when asked.
- Page accents: About strawberry, Experience sunshine, Engineering meadow, Design sky, Playground lavender, Contact peach. Small optional interactions should stay lightweight and keyboard accessible.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
