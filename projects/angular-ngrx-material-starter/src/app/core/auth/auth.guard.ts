import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map } from 'rxjs';

import { AppState } from '../core.state';
import { selectIsAuthenticated } from './auth.selectors';

export const authGuard: CanActivateFn = () => {
  const store = inject<Store<AppState>>(Store);
  const router = inject(Router);

  return store
    .select(selectIsAuthenticated)
    .pipe(
      map((isAuthenticated) => isAuthenticated || router.createUrlTree(['/']))
    );
};
