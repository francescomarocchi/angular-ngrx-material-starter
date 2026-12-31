# @anms/shell

Reusable Angular shell library for the Angular NgRx Material Starter workspace.

## Contents

- `ShellComponent` (`<anms-shell>`): toolbar, sidenav, footer, language/theme
  controls, view transitions and `[shellToolbarActions]` projection slot
- `provideShell(config)`: UI infrastructure, translations, Material symbols,
  HTTP error interception, title strategy, root NgRx store and DevTools
- `withShellRoutes(routes)` / `SHELL_ROUTES`: built-in shell routes such as
  `/settings`
- Settings feature (component + NgRx state/effects) owned by the shell
- Shared UI: `BigInputComponent`, `BigInputActionComponent`
- Core services: notifications, animations, local storage
- Global SCSS entry point: `src/styles/shell.scss`
- Translation bundles: `src/assets/i18n/*.json`

## Usage

```ts
import { provideShell, withShellRoutes } from '@anms/shell';

export const routes = withShellRoutes([/* application routes */]);

bootstrapApplication(AppComponent, {
  providers: [provideShell(shellConfig), provideRouter(routes)]
});
```

Import the shell global styles from the application stylesheet:

```scss
@use '../../shell/src/styles/shell';
```

## Build

```bash
ng build shell
```

## Test

```bash
ng test shell --watch=false
```
