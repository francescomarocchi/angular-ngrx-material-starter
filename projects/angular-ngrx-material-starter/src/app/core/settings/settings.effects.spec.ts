import type { Mocked } from 'vitest';
import { expect } from 'vitest';
import { OverlayContainer } from '@angular/cdk/overlay';
import { TranslateService } from '@ngx-translate/core';
import { Actions } from '@ngrx/effects';
import { TestScheduler } from 'rxjs/testing';
import { Store } from '@ngrx/store';
import { EMPTY, of } from 'rxjs';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';

import { AnimationsService } from '../animations/animations.service';
import { AppState } from '../core.state';
import { LocalStorageService } from '../local-storage/local-storage.service';

import { SETTINGS_KEY, SettingsEffects } from './settings.effects';
import { SettingsState } from './settings.model';
import { actionSettingsChangeTheme } from './settings.actions';

const scheduler = new TestScheduler((actual, expected) =>
  expect(actual).toEqual(expected)
);

describe('SettingsEffects', () => {
  let localStorageService: Mocked<LocalStorageService>;
  let overlayContainer: Mocked<OverlayContainer>;
  let animationsService: Mocked<AnimationsService>;
  let translateService: Mocked<TranslateService>;
  let store: Mocked<Store<AppState>>;
  let effect: SettingsEffects;

  beforeEach(() => {
    localStorageService = {
      setItem: vi.fn()
    } as unknown as Mocked<LocalStorageService>;
    overlayContainer = {
      getContainerElement: vi.fn()
    } as unknown as Mocked<OverlayContainer>;
    animationsService = {
      updateRouteAnimationType: vi.fn()
    } as unknown as Mocked<AnimationsService>;
    translateService = {
      use: vi.fn()
    } as unknown as Mocked<TranslateService>;
    store = {
      pipe: vi.fn(),
      select: vi.fn(),
      dispatch: vi.fn()
    } as unknown as Mocked<Store<AppState>>;

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        SettingsEffects,
        { provide: LocalStorageService, useValue: localStorageService },
        { provide: OverlayContainer, useValue: overlayContainer },
        { provide: AnimationsService, useValue: animationsService },
        { provide: TranslateService, useValue: translateService },
        { provide: Store, useValue: store },
        provideMockActions(() => EMPTY)
      ]
    });
  });

  it('should persist settings on change', () => {
    scheduler.run((helpers) => {
      const { cold } = helpers;

      const settings: SettingsState = {
        language: 'en',
        pageAnimations: true,
        elementsAnimations: true,
        theme: 'default',
        nightTheme: 'default',
        autoNightMode: false,
        stickyHeader: false,
        hour: 12
      };
      store.pipe.mockReturnValue(of(settings));
      const persistAction = actionSettingsChangeTheme({ theme: 'DEFAULT' });
      const source = cold('a', { a: persistAction });
      const actions = new Actions(source);

      TestBed.overrideProvider(Actions, { useValue: actions });

      effect = TestBed.inject(SettingsEffects);

      effect.persistSettings.subscribe(() => {
        expect(localStorageService.setItem).toHaveBeenCalledWith(
          SETTINGS_KEY,
          settings
        );
      });
    });
  });

  afterEach(() => {
    TestBed.resetTestingModule();
  });
});
