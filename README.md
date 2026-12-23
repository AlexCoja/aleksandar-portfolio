# aleksandar licanin — portfolio

Next.js 16 (App Router) · TypeScript · styled-components · GSAP + Lenis · ESLint · Prettier · Vitest · Husky

## Getting started

```bash
nvm use          # Node 22
pnpm install
pnpm dev         # http://localhost:3000
```

## Scripts

| script               | what it does                                   |
| -------------------- | ---------------------------------------------- |
| `pnpm dev`           | dev server                                     |
| `pnpm build`         | production build                               |
| `pnpm lint`          | ESLint (flat config, Next + TS rules)          |
| `pnpm lint:fix`      | ESLint with autofix                            |
| `pnpm format`        | Prettier write                                 |
| `pnpm format:check`  | Prettier check (CI)                            |
| `pnpm typecheck`     | generate Next route types, then `tsc --noEmit` |
| `pnpm test`          | all component tests, once                      |
| `pnpm test:watch`    | tests that rerun while you work                |
| `pnpm test:coverage` | tests + coverage, fails below 80%              |
| `pnpm check`         | typecheck + lint + format check, in one go     |

## Tests

Vitest + React Testing Library. Every component has a test next to it, named after the
component: `Button.tsx` → `Button.test.tsx`. Only components have tests. Hooks, utils, styles,
providers, pages and scripts have none and do not count in the coverage.

- Coverage must be at least 80% **overall and in every single component** (statements, branches, functions
  and lines). The limits are in `vitest.config.mts`; the full report opens from `coverage/index.html`.
- Tests run on the real GSAP. `setDevice()` switches to mobile or reduced motion and
  `renderWithTheme()` adds the theme. Both are in `src/test/`.
- The test tools and the TypeScript scripts need Node 22.22.2 or newer.

## Commits and pushing

Commit messages look like this: `type(scope): short message`

- type: `chore`, `feature` or `hotfix`
- scope: what it is about, lowercase: `hero`, `project-types`, `deps`
- at most 72 characters in total

```
feature(hero): add scroll animation
hotfix(contact): correct the email link
chore(deps): update next
```

Before every `git push`, Husky (`.husky/pre-push`) checks the commit names, Prettier, ESLint, and the
tests with coverage. If one fails, nothing is pushed.

## Folder structure

```
src/
├── app/                  # routes only: layout, pages, metadata
├── components/
│   ├── atoms/            # smallest pieces: Button, Chip, Container, RollLink, ShapeArt
│   ├── molecules/        # SectionHead, CycleRing, ProjectTypeCard, ExperienceBar, SkillRow
│   ├── organisms/        # Loader, Cursor, Header, Hero, Services, ProjectTypes, Technologies, ProfileLinks, Contact
│   └── templates/        # page layouts that compose organisms: HomeTemplate
├── data/                 # all page copy (site.ts)
├── hooks/                # shared hooks: useIntro.ts
├── lib/                  # third-party setup: gsap.ts
├── providers/            # app-providers, intro-provider, smooth-scroll, styled-components-registry
├── styles/               # theme.ts, global.ts, mixins.ts, styled.d.ts
├── test/                 # test setup and helpers
├── types/                # shared TypeScript types
└── utils/                # shared helpers: shapes.ts
```

### Naming convention

Checked by `pnpm lint` (`eslint-rules/file-naming.ts`).

| what                      | name                        | example                     |
| ------------------------- | --------------------------- | --------------------------- |
| folders                   | lowercase, words joined `-` | `project-types/`            |
| component files           | PascalCase, same as folder  | `ProjectTypes.tsx`          |
| hooks, shared or specific | `useSomething.ts`           | `hooks/useProjectSlider.ts` |
| utils, lib, styles, data  | lowercase                   | `utils/shapes.ts`           |

Each component (and provider) has its own folder:

```
project-types/
├── ProjectTypes.tsx        # markup only
├── ProjectTypes.test.tsx   # its tests
├── styles.ts             # styled-components (imported as `* as S`)
├── types.ts              # props and every other type the component uses
├── constants.ts          # only if it has constants
├── hooks/                # only if it has its own logic
│   ├── useSliderDrag.ts
│   └── useProjectSlider.ts
└── index.ts              # public export
```

- A hook used by one component lives in that component's `hooks/`. Once a second component
  needs it, move it to `src/hooks`.
- Components, hooks and utils are arrow functions: `export const Button = () => {}`. ESLint checks
  this.
- A component without props or other types has no `types.ts`.
- Every layer has a barrel: `import { Button, Chip } from '@/components/atoms'`.
- Styled props are transient (`$core`, `$variant`) so they never reach the DOM.
- **Layer rule (enforced by ESLint):** a layer imports only from layers below it —
  atoms → nothing, molecules → atoms, organisms → atoms + molecules, templates → all.
- Copy lives in `src/data/site.ts`; components stay presentational.

## Design tokens

`src/styles/theme.ts` mirrors the Figma variables and text styles. Colors come from the CV:

- colors: `white`, `cream`, `yellow100`, `yellow200`, `yellow300`, `yellow` (#F6B93B), `ink`, `muted`.
  Yellow is for fills only; as text on white it is too hard to read
- type: `displayXl`, `displayL`, `headingL/M/S`, `bodyXl/L/M`, `label`. Base values are the 390px
  frame, `md` overrides the 1440px frame; display sizes scale with the viewport so the name always fits
- fonts: Bricolage Grotesque (display) + Instrument Sans (text) via `next/font`

Use the mixins from `src/styles/mixins.ts` instead of hard-coding values: `typography()`, `gutters`,
`sectionSpacing` and `leaf()` (two opposite corners rounded, the shape used across the page).

## Content

- Copy, links and skills: `src/data/site.ts`
- Photo: `public/images/aleksandar-licanin.jpg`
- CV: `public/aleksandar-licanin-cv.pdf`, the public version without a phone number. Everything in
  `public/` can be downloaded by anyone once the site is online, so don't replace it with the full CV
- Illustrations are drawn from data (`ShapeArt` + `src/utils/shapes.ts`), so they use the theme colors

## Motion

GSAP (+ ScrollTrigger, SplitText) and Lenis, following the motion spec frame in Figma:

| where                    | what                                                                        |
| ------------------------ | --------------------------------------------------------------------------- |
| `SmoothScroll`, `Cursor` | Lenis on GSAP's ticker; cursor dot that grows over links                    |
| `Loader`                 | leaf tiles fill the screen, turn and open to the hero                       |
| `Hero`                   | name rises letter by letter, tiles rotate into place, leaves turn on scroll |
| `Services`               | the ring stays in view; scroll draws each arc and lights up its service     |
| `ProjectTypes`           | pinned sideways scroll, counter, drag, prev/next; the card in front plays   |
| `Technologies`           | bars grow to their years; chips pop in row by row                           |
| `ProfileLinks`           | on hover the CV page straightens and the tiles turn                         |
| `Contact`                | on hover the letters wave and the arrow tile follows the cursor             |

- The motion code is in each component's `hooks/` folder.
- Import GSAP from `@/lib/gsap` so plugins are registered.
- Every animation sits inside `gsap.matchMedia()` and is skipped for `prefers-reduced-motion`.
- Sections wait for `useIntro().done` before their entrance animations.
