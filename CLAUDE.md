# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

The rules in AGENTS.md (imported above) apply in full: check the Expo SDK docs before using any API, use `npx expo install` to add packages, and run lint and typecheck before you call a task done.

## Project facts

- Expo SDK **58** (`expo ~58.1`), React Native 0.88, React 19.3, TypeScript 6 (strict). Package manager is **npm** (`package-lock.json`, no `bun.lock`), so use `npx`.
- Entry point is `expo-router/entry`. `app.json` turns on `experiments.typedRoutes` (route types are generated into `.expo/types/router.d.ts`, so `href`s are type-checked) and `experiments.reactCompiler` (don't add `useMemo`/`useCallback` by hand only for memoization).
- `web.output` is `"server"`.
- No test runner is set up (no Jest config or test files). The only checks are `npx expo lint` and `npx tsc --noEmit`.
- `npm run reset-project` (`scripts/reset-project.js`) moves the starter code into `example/` and leaves an empty `src/app/`. Don't run it unless asked.

## Architecture

This is a course assignment (DOT311, week 9: navigation). The lecture notes PDF in the repo root is the spec. The app is a launcher: a home screen links to three separate mini-apps, each in its own Expo Router group.

- **Routing:** `src/app/_layout.tsx` is a root `Stack` with no header. It holds `index` (the home launcher) and one group per mini-app: `(app1)`, `(app2)` and `(app3)`. Each group has its own `_layout.tsx` and navigators.

  ```
  Stack (root)
  ├── index                      /                 home launcher
  ├── (app1) Stack               game menu (Stack with Tabs inside)
  │   ├── (tabs) Tabs            menu /menu · settings /settings · about /about
  │   └── play                   /play  (full screen over the tabs)
  ├── (app2) Stack               level list and detail
  │   ├── levels                 /levels
  │   └── level/[id]             /level/2
  └── (app3) Tabs                tabbed game (Tabs with a Stack inside)
      ├── (chapters) Stack       Bölümler tab, headerShown: false on the tab
      │   ├── chapters           /chapters
      │   └── chapter/[id]       /chapter/2
      ├── achievements           /achievements
      └── profile                /profile
  ```

  - Detail screens get only the `id` from the URL. They look the level up with `findLevelById` (`src/utils/levels.ts`, which compares with `Number(id)`) and set their header title with `<Stack.Screen options>` inside the screen. They also handle unknown and locked ids.
  - A tab whose screen holds its own `Stack` (`(chapters)` in app3) sets `headerShown: false` on the tab, so the Stack's header (with its back arrow) is the only header.
- **Route name collisions:** group names in parentheses don't appear in URLs, so every screen in every group shares one URL space with the others. Each mini-app therefore uses its own path names. app1's menu is `menu.tsx`, not `(tabs)/index.tsx`, which would clash with the home `/`. app3 lists levels at `/chapters` and `/chapter/[id]` so it doesn't override app2's `/levels` and `/level/[id]`. Check the tree above before adding a screen.
- **typedRoutes quirks:**
  - Push dynamic routes in object form (`{ pathname: '/level/[id]', params: { id: String(id) } }`); a template string with a number in it fails the typecheck.
  - The generated types list an `index.tsx` inside a plain folder as `/folder/index`, not `/folder`. Use a named file inside a group instead (as `(chapters)/chapters.tsx` does).
  - The types in `.expo/types/router.d.ts` are regenerated while `npx expo start` is running. If a new route fails the typecheck, start the dev server.
- **Home cards:** `APP_ENTRIES` in `src/constants/app.ts` drives the home screen. A card without an `href` shows as "Yakında". To link a new mini-app, set its `href`.
- **Shared modules (outside `src/app/`):**
  - Colors are in `src/constants/Colors.ts`; don't hard-code hex values.
  - App strings such as `GAME_TITLE` are in `src/constants/app.ts`.
  - Prop and data `type`s are in `src/types/`.
  - Data arrays and their model types are in `src/data/`: `levels.ts` (`Bolum`), `achievements.ts` (`Achievement`) and `player.ts` (`Player`). Helper functions are in `src/utils/`. app2 and app3 share the same level data.
  - `StyleSheet.create` styles are in `src/styles/*Styles.ts`:
    - `menuStyles` is app1's navy and gold theme.
    - `levelStyles` holds the light cards and detail styles that app2 and app3 share.
    - `homeStyles` and `tabStyles` cover the home screen and app3's tab bar.
  - Components are in `src/components/` and use PascalCase file names. `LevelCard`, `LevelDetailInfo` and `ActionButton` are shared by app2 and app3.
- **Naming:** files, folders and identifiers are English/ASCII. The one exception is the `Bolum` type name, which the spec requires. Only text shown on screen is Turkish.
- **Icons:** tab icons use `SymbolView` from `expo-symbols`, with an SF Symbol name for iOS and a Material name for Android and web. `@expo/vector-icons` (used in the PDF) is not installed.
- **Path aliases** (`tsconfig.json`): `@/*` → `src/*`, `@/assets/*` → `assets/*`.

## Note on React Navigation packages

`@react-navigation/native`, `native-stack` and `bottom-tabs` were added to `package.json` directly (uncommitted, not through `expo install`). Expo Router already wraps React Navigation and AGENTS.md requires Expo Router for navigation. Build stacks and tabs through `expo-router` (`Stack`, `Tabs`, `NativeTabs` in `_layout.tsx` files), not through hand-made `NavigationContainer`s. (`npx expo install --fix` reports their current versions as compatible with SDK 58.)
