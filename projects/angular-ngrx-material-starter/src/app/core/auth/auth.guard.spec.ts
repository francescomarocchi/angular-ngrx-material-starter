import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, UrlTree } from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { firstValueFrom } from 'rxjs';

import { authGuard } from './auth.guard';
import { selectIsAuthenticated } from './auth.selectors';

describe('authGuard', () => {
  let store: MockStore;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMockStore()]
    });
    store = TestBed.inject(MockStore);
  });

  it('allows navigation when authenticated', async () => {
    store.overrideSelector(selectIsAuthenticated, true);

    const result = await TestBed.runInInjectionContext(() =>
      firstValueFrom(authGuard({} as never, {} as never))
    );

    expect(result).toBe(true);
  });

  it('redirects to the home page when not authenticated', async () => {
    store.overrideSelector(selectIsAuthenticated, false);

    const result = await TestBed.runInInjectionContext(() =>
      firstValueFrom(authGuard({} as never, {} as never))
    );

    expect(result).toBeInstanceOf(UrlTree);
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/');
  });
});
