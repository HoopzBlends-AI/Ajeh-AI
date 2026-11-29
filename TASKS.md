# Identified Follow-up Tasks

## 1. Fix Typo
- **Issue**: The build command in the project README capitalizes "pnpm" (`Pnpm run build`), which is inconsistent with the other commands and does not match the actual package script naming convention.【F:README.md†L32-L35】
- **Proposed Task**: Update the README to use the correct lowercase command (`pnpm run build`) for consistency and to prevent copy/paste errors.

## 2. Fix Bug
- **Issue**: The registration page links to `/terms` and `/privacy`, but these routes are not defined in the application router, so users hit the 404 page immediately after clicking them.【F:Build Ajeh! AI Assistant/workspace/dashboard/src/pages/Register.jsx†L176-L189】【F:Build Ajeh! AI Assistant/workspace/dashboard/src/App.jsx†L52-L78】
- **Proposed Task**: Add dedicated Terms of Service and Privacy Policy routes (and placeholder pages) or update the links to point to existing content so the navigation no longer breaks.

## 3. Fix Documentation Discrepancy
- **Issue**: The README describes the project as "React + TypeScript", but the source files are plain JavaScript/JSX (e.g., `App.jsx`).【F:README.md†L4-L6】【F:Build Ajeh! AI Assistant/workspace/dashboard/src/App.jsx†L1-L84】
- **Proposed Task**: Align the documentation with the implementation by either updating the README to describe the actual JavaScript stack or migrating the codebase to TypeScript.

## 4. Improve Test Coverage
- **Issue**: Core authentication flows in `AuthContext.jsx` manipulate localStorage and update auth state, yet there are no automated tests verifying these behaviors, and the package scripts do not include any test command.【F:Build Ajeh! AI Assistant/workspace/dashboard/src/context/AuthContext.jsx†L22-L174】【F:Build Ajeh! AI Assistant/workspace/dashboard/package.json†L7-L29】
- **Proposed Task**: Introduce unit tests (e.g., using Vitest + React Testing Library) to cover login, register, logout, and profile update paths, and wire a `test` script into `package.json` so these checks can run in CI.
