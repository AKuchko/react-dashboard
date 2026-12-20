# AGENTS.md

## Stack

React 18, TypeScript (strict), Vite 7, CSS Modules, Vitest + jsdom + React Testing Library + `@testing-library/jest-dom`, ESLint + Stylelint.

## Project Structure

- `src/pages/PageName/` — top-level screens (`PageName.tsx`, `PageName.module.css`, `PageName.test.tsx`, `index.ts`). Compose layouts, components, hooks, and utils. Colocate single-consumer pure helpers next to their consumer; never filter server-fetched lists on the client.
- `src/components/ui/` — domain-agnostic primitives (`ChipFilter`, `SearchField`, `Skeleton`, `SkeletonRows`, `Modal`, `ErrorState`, `EmptyState`). Must not import from `runs/` or `pages/`.
- Icons: source SVGs live in `src/assets/icons/` (kebab-case file names, `viewBox` required, `currentColor` for monochrome fills/strokes). They are imported directly as default-export React components via `vite-plugin-svgr` (configured in `vite.config.ts` with `icon: true`): `import SearchIcon from "@/assets/icons/search.svg?react"`. No generated `.tsx` files or generation scripts.
- `src/components/layout/` — page shell components (`AppHeader`, `PageLayout`). Reusable across pages via props/slots.
- `src/components/runs/` — domain components for runs (`RunStatusBadge`, `RunList`, `RunRow`, `RunDetailsModal`). May compose `ui/` primitives.
- `src/hooks/` — `use*` hooks (`useRuns.ts`). Extract logic only when justified by complexity or reuse.
- `src/api/` — data access and mock service (`runsApi.ts`, `mockData.ts`, `filterRuns.ts`, `index.ts`). Search and filtering belong to the API request (`fetchRuns(filters)`), not the UI. Do not call APIs directly in JSX or add unnecessary abstraction layers.
- `src/utils/` — shared, domain-agnostic pure functions grouped into flat files by purpose (`format.ts` + `index.ts`); no folder per function and no single-consumer feature logic.
- `src/types/` — shared domain types (`Run`, `RunStatus`, `RunFilters`, `RunStatusFilter`) + `index.ts`. Do not duplicate types or define shared domain types inside UI components or utils.

Every component lives in its own `ComponentName/` folder containing `ComponentName.tsx`, `ComponentName.module.css`, and `index.ts` (`export { ComponentName } from "./ComponentName"`). Do not extract trivial JSX fragments or put heavy business logic in UI components.

## Imports and Exports

- Named exports only (`export function` / `const` / `type`) in TS/TSX modules; no `default export`. Sole exception: `*.svg?react` imports produced by `vite-plugin-svgr`, which are default exports.
- Use the `@/*` alias (`src/*`) for cross-directory imports; relative `./` only within the same directory (CSS Module, sibling module, `index.ts`).
- Import through each module's `index.ts`, never internal files. Use `import type` for type-only imports.
- Import order is enforced by `eslint-plugin-perfectionist/sort-imports`: builtin/external → `@/` internal → relative → styles → type imports last, alphabetically by path, with one blank line between groups. Run `npm run lint:fix` to sort automatically.

## React, TypeScript, and State

- Functional components, Rules of Hooks, stable `key` values in lists, self-explanatory variable and function names.
- Never use `useEffect` for filtering or derived state; compute values during render or via pure helpers. Use `useMemo` / `useCallback` only when justified.
- Fetch data in effects via promise callbacks with a cleanup flag (`isCurrentRequest`) to avoid races and `set-state-in-effect` violations.
- Use standard React hooks for state at the lowest sensible level; no duplicated state or third-party state managers.
- Prefer early returns and composition over nested ternaries and universal components; avoid direct DOM manipulation.
- Strict TypeScript: no `any` (use `unknown`), no unjustified `as`, `!`, or `@ts-ignore`, never disable type checks or lint rules to bypass errors.

## Styles and UI

- CSS Modules only, colocated with components (camelCase class names); global styles and theme CSS variables live in `src/index.css`. Reuse variables and shared grid custom properties; no inline styles or global classes.
- Render UI icons via `.svg?react` default imports from `@/assets/icons/` instead of inline `<svg>` in components: size via `width`/`height` props (default `1em` via SVGR `icon: true`), color via parent CSS `color` (`currentColor`), positioning via `className`, `aria-hidden="true"` for decorative icons (pass `aria-label` only for standalone meaningful icons). Standalone brand artwork (e.g. colored `AppHeader` logo) may stay inline.
- All user-facing text must be in Russian, except spec terms (`RunForge`, `Runs`, `LIVE`, `All`, status names).
- Use semantic HTML, keyboard-accessible controls, and appropriate ARIA attributes.
- Handle loading / error / empty / success states, long text, and responsive layout down to 360px without horizontal scrolling.

## Principles and Restrictions

- Inspect existing code first and follow its patterns; keep diffs minimal.
- Do not refactor unrelated code, remove features without request, duplicate logic, or change architecture/public interfaces unnecessarily.
- Do not add dependencies or modify Vite / TypeScript / Vitest / ESLint / Stylelint / `package.json` configs without justification.
- No circular dependencies, leftover debug/temporary code, or comments that merely restate obvious code.

## Testing

- Keep the test suite minimal: `src/pages/DashboardPage/DashboardPage.test.tsx` covers the core scenarios (status filtering, search, search clear button, empty search reset, opening run details) with `@/api` mocked via `vi.mock`.
- Test observable user behavior via RTL (`userEvent`, `findBy*` / `waitFor`), not implementation details. Add colocated tests only when new non-trivial logic genuinely needs coverage.

## Commands and Validation

- `npm run dev` — dev server; `npm run build` — `tsc -b && vite build`; `npm test` — run Vitest; `npm run test:watch` — watch mode.
- `npm run lint` / `npm run lint:fix` — ESLint check / autofix (including import sorting).
- `npm run lint:css` / `npm run lint:css:fix` — Stylelint check / autofix for `src/**/*.css`.
- Use other scripts only if defined in `package.json`.
- After changes: run relevant tests, `npm run lint`, `npm run lint:css`, and `npm run build` (for code changes), review `git status` / `git diff`, and ensure no unrelated changes, extra dependencies, or temporary files remain.
- Final report: summarize what was implemented, files added/changed, checks run and their results, and any open issues. Never claim unrun or failing checks passed.
