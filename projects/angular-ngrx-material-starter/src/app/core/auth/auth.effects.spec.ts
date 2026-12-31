import type { Mocked } from 'vitest';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { getEffectsMetadata } from '@ngrx/effects';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { ReplaySubject } from 'rxjs';

import { LocalStorageService } from '../local-storage/local-storage.service';
import { authLogin, authLogout } from './auth.actions';
import { AUTH_KEY, AuthEffects } from './auth.effects';

describe('AuthEffects', () => {
  let actions$: ReplaySubject<Action>;
  let localStorageService: Mocked<LocalStorageService>;
  let router: Mocked<Router>;
  let effect: AuthEffects;

  beforeEach(() => {
    actions$ = new ReplaySubject<Action>(1);
    localStorageService = {
      setItem: vi.fn()
    } as unknown as Mocked<LocalStorageService>;
    router = {
      navigate: vi.fn()
    } as unknown as Mocked<Router>;

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        AuthEffects,
        provideMockActions(() => actions$),
        {
          provide: LocalStorageService,
          useValue: localStorageService
        },
        {
          provide: Router,
          useValue: router
        }
      ]
    });

    effect = TestBed.inject(AuthEffects);
  });

  describe('login', () => {
    it('should not dispatch any action', () => {
      const metadata = getEffectsMetadata(effect);

      expect(metadata.login?.dispatch).toEqual(false);
    });

    it('should persist the authenticated flag', () => {
      effect.login.subscribe();
      actions$.next(authLogin());

      expect(localStorageService.setItem).toHaveBeenCalledWith(AUTH_KEY, {
        isAuthenticated: true
      });
    });
  });

  describe('logout', () => {
    it('should not dispatch any action', () => {
      const metadata = getEffectsMetadata(effect);

      expect(metadata.logout?.dispatch).toEqual(false);
    });

    it('should persist the logged-out flag and navigate home', () => {
      effect.logout.subscribe();
      actions$.next(authLogout());

      expect(localStorageService.setItem).toHaveBeenCalledWith(AUTH_KEY, {
        isAuthenticated: false
      });
      expect(router.navigate).toHaveBeenCalledWith(['']);
    });
  });
});
