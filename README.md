# Angular NgRx Material Starter

A modern starter kit for Angular applications built with standalone components,
NgRx, Angular Material, zoneless change detection, Vitest and Playwright.

This repository is intentionally small: it demonstrates the architecture and
tooling that are useful in a real application without carrying legacy framework
scaffolding or demo-only features.

## Stack

- Angular 22 with standalone components, signals and zoneless change detection
- NgRx 22 for state, effects, entity and DevTools
- Angular Material 22 with four M3 themes and runtime theme switching
- `@ngx-translate/core` for runtime translations, including RTL languages
- SCSS with native layout utilities (no Bootstrap)
- Material Symbols icons
- Vitest for unit tests via the Angular CLI unit-test builder
- Playwright for end-to-end tests
- ESLint flat config (TypeScript + templates) + Prettier

## Getting started

```bash
npm install
npm start
```

The app is served on [http://localhost:4200](http://localhost:4200).

## Commands

- `npm start` – start the development server
- `npm run build` – production build
- `npm run build:prod` – production build with the production environment
- `npm start:prod` – build, then serve the bundle through the included Express
  server
- `npm test` – run unit tests once
- `npm run test:watch` – run unit tests in watch mode
- `npm run test:ui` – open the Vitest UI
- `npm run test:coverage` – run unit tests with coverage
- `npm run e2e` – run Playwright tests
- `npm run e2e:ui` – run Playwright in UI mode
- `npm run e2e:install` – install the Chromium browser used by CI
- `npm run lint` – run ESLint
- `npm run format:write` – format the repository with Prettier
- `npm run format:test` – verify formatting
- `npm run ci` – run the full quality gate

## Features

- Lazy-loaded feature routes with route-level state and effects
- Lazy NgRx feature stores (`provideState`)
- NgRx effects for persistence, auth and UI side effects
- `@ngrx/entity`-based CRUD example
- Reactive forms with validation, autosave and persistence
- Responsive Material shell with side navigation and toolbar
- Runtime language switching with English, German, Slovak, French, Spanish,
  Portuguese, Chinese, Hebrew and Arabic
- Four Material themes, auto night mode and sticky header settings
- Local storage persistence with state rehydration
- Shared notification service backed by Material snackbars
- Error handling and HTTP error interception
- View transitions and reduced-motion-aware animation settings
- Vitest component/store tests and Playwright end-to-end tests

## Project structure

```
projects/
  angular-ngrx-material-starter/
    src/app/
      core/       # auth, settings, persistence, layout and shared services
      features/   # about, feature list, settings and examples
      shared/     # standalone shared components
    e2e/          # Playwright tests
  server/         # production static server with SPA fallback
```

## Notes

- The app uses path-based routing. The included production server falls back to
  `index.html` so deep links work.
- The auth flow is a deliberately small demo built on NgRx actions/effects. It
  is the place to plug in a real identity provider.
- The examples are intentionally demo-sized. Replace them with your own domain
  features when starting a new project.

## License

MIT
