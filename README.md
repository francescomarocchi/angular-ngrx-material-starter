# Angular NgRx Material Starter

A modern Angular workspace split into a reusable **shell** foundation and a
**frontend** application:

```
projects/
  shell/      # Angular library: layout, themes, core providers, settings, shared UI, i18n loader
  frontend/   # Angular application: business features, routes, auth demo, branding
  server/     # Express static server for production previews
```

The shell owns the application infrastructure and root store; the frontend
application extends it with lazy-loaded features and feature state.

## Stack

- Angular 22 with standalone components, signals and zoneless change detection
- NgRx 22 for state, effects, entity and DevTools
- Angular Material 22 with four M3 themes and runtime theme switching
- `@ngx-translate/core` with split shell and application translation bundles
- Material Symbols icons
- SCSS with native layout utilities
- Vitest via the Angular CLI unit-test builder
- Playwright for end-to-end tests
- ESLint flat config (TypeScript + templates) + Prettier

## Getting started

```bash
npm install
npm start
```

The app is served on [http://localhost:4200](http://localhost:4200).

## Creating a feature

Use the local Angular schematic to generate a lazy-loaded feature with its own
NgRx slice and route registration:

```bash
npm run generate:feature -- reports
```

This creates `projects/frontend/src/app/features/reports/` with:

- standalone `OnPush` component, template, styles and spec
- `reports.routes.ts` with lazy feature providers
- NgRx actions, model, reducer, selectors and effects
- a lazy route added to `projects/frontend/src/app/app-routing.routes.ts`

The generator targets the `frontend` project by default; pass `--project <name>`
if you add another application project.

## Shell API

`frontend` composes the shell in `src/main.ts`:

```ts
import { provideShell, ShellConfig } from '@anms/shell';

const shellConfig: ShellConfig = {
  brand: {
    logo: 'assets/logo.png',
    shortTitle: 'anms.title.short',
    longTitle: 'anms.title.long'
  },
  navigation: [{ link: 'about', label: 'anms.menu.about' }],
  footerLinks: [{ label: 'Angular', href: 'https://angular.dev' }]
};

bootstrapApplication(AppComponent, {
  providers: [
    provideShell(shellConfig),
    provideRouter(routes),
    provideState('auth', authReducer),
    provideEffects([AuthEffects])
  ]
});
```

The shell provides:

- `ShellComponent` (`<anms-shell>`) with toolbar, sidenav, footer,
  theme/language controls and a `[shellToolbarActions]` projection slot
- `provideShell(config)` with Material icons, native date adapter, HTTP
  interceptor, error handler, title strategy, translations, root NgRx store
  (`settings`) and DevTools
- `withShellRoutes(routes)` / `SHELL_ROUTES` for built-in shell routes such as
  `/settings`
- shared UI (`anms-big-input`, `anms-big-input-action`), notification and
  animation services, local storage and settings actions/selectors
- global shell styles imported by `frontend/src/styles.scss`

Frontend-specific themes are layered on top of the shell tokens in
`projects/frontend/src/styles.scss`.

## Translations

Translations are split by ownership:

- `projects/shell/src/assets/i18n/*.json` — shell/settings keys, copied to
  `assets/shell/i18n/` in the frontend build
- `projects/frontend/src/assets/i18n/*.json` — feature/application keys, copied
  to `assets/i18n/`

The shell translation loader merges both bundles for the active language.

## Commands

- `npm start` – start the frontend dev server
- `npm run build` – build the frontend
- `npm run build:prod` – build the frontend with production configuration
- `npm run build:shell` – build the shell library
- `npm run start:prod` – build, then serve the bundle through the Express server
- `npm run generate:feature -- <name>` – scaffold a feature with NgRx state and
  route
- `npm test` – run unit tests for shell and frontend
- `npm run test:shell` / `npm run test:frontend` – run one project's tests
- `npm run test:watch` – run frontend tests in watch mode
- `npm run test:ui` – open the Vitest UI
- `npm run test:coverage` – run frontend tests with coverage
- `npm run e2e` – run Playwright tests
- `npm run e2e:ui` – run Playwright in UI mode
- `npm run e2e:install` – install the Chromium browser used by CI
- `npm run lint` – run ESLint
- `npm run format:write` / `npm run format:test` – format / verify formatting
- `npm run ci` – run the full quality gate

## Notes

- The shell owns the root NgRx store (`settings`); applications and generated
  features extend it with `provideState` / `provideEffects`.
- Shell code must never import from `frontend`; enforce this direction in code
  and lint rules.
- The auth demo lives in `frontend` (`src/app/auth`) and is registered as a root
  feature state by the application bootstrap.
- The production Express server uses `dist/frontend/browser`.

## License

MIT
