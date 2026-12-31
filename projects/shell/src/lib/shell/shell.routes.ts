import { Routes } from '@angular/router';

export const SHELL_ROUTES: Routes = [
  {
    path: 'settings',
    loadComponent: () =>
      import('../settings/settings-container.component').then(
        (m) => m.SettingsContainerComponent
      ),
    title: 'anms.menu.settings'
  }
];

/**
 * Adds the built-in shell routes (such as Settings) before the wildcard route
 * so application routes can stay focused on business features.
 */
export function withShellRoutes(routes: Routes): Routes {
  const wildcardIndex = routes.findIndex((route) => route.path === '**');

  if (wildcardIndex === -1) {
    return [...routes, ...SHELL_ROUTES];
  }

  return [
    ...routes.slice(0, wildcardIndex),
    ...SHELL_ROUTES,
    ...routes.slice(wildcardIndex)
  ];
}
