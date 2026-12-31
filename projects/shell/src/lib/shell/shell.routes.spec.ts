import { SHELL_ROUTES, withShellRoutes } from './shell.routes';

describe('shell routes', () => {
  it('includes the built-in settings route', () => {
    expect(SHELL_ROUTES.some((route) => route.path === 'settings')).toBe(true);
  });

  it('adds shell routes before the wildcard route', () => {
    const routes = withShellRoutes([
      { path: 'home', redirectTo: '' },
      { path: '**', redirectTo: 'home' }
    ]);

    expect(routes.map((route) => route.path)).toEqual([
      'home',
      'settings',
      '**'
    ]);
  });

  it('appends shell routes when no wildcard exists', () => {
    const routes = withShellRoutes([{ path: 'home', redirectTo: '' }]);

    expect(routes.map((route) => route.path)).toEqual(['home', 'settings']);
  });
});
