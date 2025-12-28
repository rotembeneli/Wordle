# Copilot instructions for wordle-frontend

This file contains targeted guidance for AI coding agents working in this repository. Keep suggestions specific, minimal, and consistent with existing patterns.

1. Project summary
- Small React + Vite frontend (no backend in this repo). Entry: `src/main.jsx` -> `src/App.jsx`.
- Main routes: `App.jsx` mounts `GamePage` at `/` (commented `LoginPage`).
- UI is componentized under `src/components/` (notable files: `Board.jsx`, `Row.jsx`, `Cell.jsx`, `Keyboard.jsx`, `Header.jsx`, `InstructionsModal.jsx`, `SettingsModal.jsx`).

2. Big-picture architecture and data flow
- `GamePage.jsx` holds the primary game state: `guesses`, `statuses`, `currentRow`, `keyColors`, `isWin`, `gameOver`, `message`, `theme`, `colorBlindMode`.
- User input flows: `Keyboard` (via `onKeyPress`) and window `keydown` both call `handleKeyPress` in `GamePage` which updates `guesses` and `statuses` and computes `keyColors`.
- Guess evaluation: `getGuessStatuses(guess, TARGET_WORD)` in `GamePage.jsx` computes `correct/present/absent`. When changing logic, update key priority logic in `GamePage` as well.
- Visual mapping: `Board` -> `Row` -> `Cell` renders `guesses` and `statuses`; `Keyboard` uses `keyColors` (lowercased keys) to color keys.

3. Important files and examples
- `src/pages/GamePage.jsx` — core game logic and state (TARGET_WORD and VALID_WORDS are hardcoded here). Example: when adding a new validation source, modify `VALID_WORDS` usage and keep UI messages (`message` state) behavior consistent.
- `src/components/Keyboard.jsx` — keys are defined in three rows; button class uses `keyColors[key.toLowerCase()]`. Keep casing and mapping consistent.
- `src/components/Board.jsx`, `Row.jsx`, `Cell.jsx` — DOM structure and CSS classes live in `src/css/`.
- `package.json` — scripts: `npm run dev` (vite), `npm run build`, `npm run preview`, `npm run lint`.

4. Developer workflows (how to build, run, lint, debug)
- Install dependencies: `npm install`.
- Run dev server with HMR: `npm run dev` (Vite). Open `http://localhost:5173` (Vite default).
- Build for production: `npm run build`; preview build: `npm run preview`.
- Linting: `npm run lint` (ESLint configured; repo uses plain JS + React typings in devDeps).
- Debugging UI issues: use browser devtools for console errors and component inspection. Vite stack traces appear in terminal and browser overlay.

5. Project-specific conventions and patterns
- Use functional React components and hooks. Keep state in `GamePage` for game logic rather than scattering across components.
- CSS is in `src/css/` (no CSS modules). When adding classes, update the corresponding CSS file for layout and theme styles.
- Key color mapping: store keys lowercased in `keyColors` (`{ a: 'present', b: 'absent', ... }`) — `Keyboard.jsx` expects `keyColors[key.toLowerCase()]`.
- Message UX: short-lived messages use `setTimeout` to clear. Follow the same pattern if adding temporary messages.
- DO NOT assume a backend or external word list — `VALID_WORDS` is hardcoded at present. Search `GamePage.jsx` before introducing external services.

6. Integration points and external deps
- Core dependencies: `react`, `react-dom`, `react-router-dom`.
- Dev tooling: `vite`, ESLint, Tailwind listed in devDependencies (tailwind present but not necessarily used in CSS files).
- No network/API calls present in repository. If you add integrations, document the new environment variables and update README.

7. Editing guidance for AI agents
- Make minimal, focused changes. Respect existing naming and component boundaries.
- When touching game logic in `GamePage.jsx`, run the app (`npm run dev`) and verify keyboard interactions and messages behave as expected.
- When introducing new UI state, follow the existing hook-style (`useState`, `useEffect`, `useCallback`) and update cleanup (e.g., remove window `keydown` listeners).
- When renaming props (e.g., `onKeyPress`), update all consumers: `Keyboard.jsx`, any tests, and the window `keydown` handler.

8. Where to look for additions or bugs
- If keyboard colors are wrong: check `GamePage.jsx`'s `keyColors` update loop and `Keyboard.jsx` mapping.
- If guesses aren't displayed correctly: check `guesses` vs `statuses` shapes and `Row`/`Cell` rendering logic.
- If styles break: look in `src/css/` (Board.css, Keyboard.css, Modals.css, etc.).

If anything above is unclear or you want more examples (e.g., a small patch showing a common change), tell me which area to expand. I can iterate on this file.
