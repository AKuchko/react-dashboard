# CLAUDE.md

@AGENTS.md

## Claude Code Instructions

### Working with the project

- Always read and follow the instructions in `AGENTS.md`.
- Before making changes, inspect the relevant files and understand existing implementation patterns.
- Prefer minimal, focused changes over unnecessary refactoring.
- Reuse existing components, hooks, utilities and types whenever possible.
- Do not introduce new dependencies without a clear justification.
- Do not change the project architecture without discussing the reasons first.

### Implementation workflow

For every task:

1. Understand the requested change and inspect relevant files.
2. Identify existing components, utilities and patterns that can be reused.
3. Make the smallest reasonable implementation.
4. Add or update tests when application behavior changes.
5. Run relevant tests and type checks.
6. Run the production build when changes affect application code.
7. Review the final diff and remove unrelated changes.

### React and TypeScript

- Follow the existing component structure and export conventions.
- Use functional components and React hooks.
- Avoid unnecessary `useEffect` and derived state.
- Avoid `any`, unsafe type assertions and unnecessary type suppression.
- Keep business logic separate from presentation when appropriate.
- Avoid premature abstractions and overengineering.
- Do not add state management libraries unless explicitly justified.

### CSS and UI

- Use CSS Modules for component-specific styles.
- Keep global styles and theme variables in `src/index.css`.
- Follow existing visual conventions and reuse existing UI components.
- All user-facing UI text must be in Russian.
- Do not introduce inline styles when CSS Modules are appropriate.

### Testing and validation

- Use Vitest, jsdom and React Testing Library.
- Prefer testing observable behavior rather than implementation details.
- Use `@testing-library/jest-dom` matchers where appropriate.
- Do not modify or remove existing tests just to make them pass.
- Never claim that tests or builds passed without actually running them.

### Communication

- Before potentially breaking changes, explain the impact and ask for confirmation.
- If requirements are ambiguous, clarify them before making significant architectural decisions.
- At the end of the task, summarize:
  - What was changed.
  - Which files were affected.
  - Which tests and checks were executed.
  - Any remaining issues or limitations.

### Restrictions

- Do not modify unrelated files.
- Do not silently remove existing functionality.
- Do not introduce new architectural patterns without justification.
- Do not suppress ESLint or TypeScript errors to bypass validation.
- Do not modify environment secrets or configuration without an explicit reason.