import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { SHELL_CONFIG } from '../config/shell.config';
import {
  selectEffectiveTheme,
  selectSettingsLanguage,
  selectSettingsStickyHeader
} from '../core/settings/settings.selectors';
import { ShellComponent } from './shell.component';

describe('ShellComponent', () => {
  let store: MockStore;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: SHELL_CONFIG,
          useValue: {
            brand: {
              logo: 'assets/logo.png',
              shortTitle: 'anms.title.short',
              longTitle: 'anms.title.long'
            },
            navigation: []
          }
        },
        provideRouter([]),
        provideMockStore(),
        provideTranslateService(),
        provideZonelessChangeDetection()
      ]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    store.overrideSelector(selectSettingsStickyHeader, true);
    store.overrideSelector(selectSettingsLanguage, 'en');
    store.overrideSelector(selectEffectiveTheme, 'default');
  });

  it('should create the shell', () => {
    const fixture = TestBed.createComponent(ShellComponent);
    const shell = fixture.componentInstance;
    expect(shell).toBeTruthy();
  });
});
