# Waypoint: teacher assessment dashboard (prototype)

A mock-data prototype that helps a 5th grade math teacher answer three questions after each benchmark window:

1. **How is my class doing?** (`/`)
2. **Which students need my attention, and why?** (`/`, then `/students/[id]`)
3. **What should I reteach?** (`/standards`)

The style guide is at `/style-guide`, opened from Settings at the bottom of the sidebar.

"Waypoint" is a placeholder product name. Change it in `lib/config.ts`.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # type check and production build
```

Stack: Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4, Motion, Recharts.

## Where things live

| What | Where |
| --- | --- |
| **Design tokens** | `app/globals.css`, in the `@theme` block. This is the only place colors, type sizes, radii, and shadows are defined. Tailwind's defaults for those are cleared. |
| Motion tokens (JS) | `lib/design/motion.ts` |
| Type role → class map | `lib/design/typography.ts` |
| Chart colors and sizes | `lib/design/chart.ts` (references the CSS variables, never hex values) |
| Style guide token reader | `lib/design/tokens.ts` parses `app/globals.css` at build time, so the style guide can't drift from the app |
| **Data access layer** | `lib/data/*`: async functions like `getClassSummary(classId)`, `getStudent(id)`, `getStandardsMastery(classId)` |
| **Mock data** | `lib/mock/*`. Only `lib/data` imports it. |
| Types | `lib/types/index.ts` |
| Product rules (bands, mastery, growth) | `lib/domain/index.ts` |
| UI building blocks | `components/ui/*` |
| Screen sections | `components/overview`, `components/student`, `components/standards`, `components/style-guide` |

## How the mock data works

- `lib/mock/catalog.ts`: class, assessment windows (with band cut scores), standards, and misconceptions.
- `lib/mock/items.ts`: fixed-form test items. Winter items have full prompts and answer options.
- `lib/mock/roster.ts`: 24 fictional students (first name and last initial only), each described by a few ability parameters.
- `lib/mock/generate.ts`: builds every item response deterministically from those parameters. It then derives raw scores, scale scores, and projections from the responses, so numbers agree across every view.
- `lib/mock/summaries.ts`: the "AI" summaries. These are pre-written sentence templates filled with computed facts, so the text always matches the numbers.

To swap in a real API, keep the function signatures in `lib/data/index.ts` and replace their bodies. Pages and components don't change.
