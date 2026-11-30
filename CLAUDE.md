# CLAUDE.md

## Communication
- Talk to the user in Roman Urdu (the user writes in Roman Urdu).
- Everything inside the project (code, comments, commit messages, docs, identifiers) is strictly in English, written the way normal code is written.

# Coding Rules

## TypeScript
- Use TypeScript everywhere with `strict` mode on.
- Never use `any`. Use `unknown` with type narrowing if the type is unclear.
- No `@ts-ignore`, no non-null assertions (`!`).
- All types live in the single shared `src/types.ts` file.
- Explicit return types on all exported functions and hooks.

## Functions & Components
- Arrow functions only. No `function` declarations.
- Functional components and hooks only. No class components.
- One component per file. Keep components under ~200 lines.
- Business logic may live inside components; extract a custom hook only when it is reused.
- Destructure props. Components and modules use default exports.

## Strings & Constants
- Strings shown in UI elements and strings used in console output go in `src/constant.ts`.
- Internal strings (protocol values, header names, key prefixes) may stay inline.
- No magic numbers. Name them as constants.
- Colors, spacing and font sizes come from the theme file, never inline.
- API endpoints and config live in a config file. Secrets only in env variables.

## Folder Structure
- Pages go in `src/pages/`, shared components in `src/components/`, helpers in `src/utils/`.
- All types go in `src/types.ts`, all constants in `src/constant.ts`, all styles in `src/styles/style.css`.
- Relative imports are fine; no path aliases.
- Import order: external libraries, then internal modules, then relative files.

## Naming
- Components and types: `PascalCase`.
- Variables, functions, hooks: `camelCase` (hooks start with `use`).
- Constants: `UPPER_SNAKE_CASE`.
- Booleans start with `is`, `has` or `should`.

## Styling
- Styles go in `src/styles/style.css`.
- A single inline style property is allowed. If an element needs more than one style property, create a CSS class instead.

## Data & State
- API calls go in a service layer, never directly inside components.
- Use `async/await` with `try/catch`. Never swallow errors silently.
- Every screen that fetches data handles loading, error and empty states.
- Never mutate state directly.

## Performance
- Complete dependency arrays in `useEffect`, `useMemo`, `useCallback`.
- Clean up subscriptions, timers and listeners in `useEffect`.
- Stable unique keys in lists. Never use the array index as a key.
- Use `useMemo` / `useCallback` only where there is a real need.

## Code Quality
- Code must pass ESLint, Prettier and `tsc --noEmit` before a task is done.
- No `console.log`, no commented-out code, no unused imports or variables.
- Don't repeat code. Extract shared logic into utils or hooks.
- Comments explain why, not what.

## Testing
- Write unit tests for utils and custom hooks.

## Working Rules
- Follow the existing patterns in the codebase before adding new ones.
- Ask before adding any new dependency.
- Keep changes limited to the task. Don't refactor unrelated code.
- Use Conventional Commits (`feat:`, `fix:`, `refactor:`).
