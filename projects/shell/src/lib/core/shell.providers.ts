import {
  EnvironmentProviders,
  ErrorHandler,
  inject,
  isDevMode,
  makeEnvironmentProviders,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners
} from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { MatIconRegistry } from '@angular/material/icon';
import { TitleStrategy } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateMultiHttpLoader } from '@ngx-translate/http-loader';

import { SHELL_CONFIG, ShellConfig } from '../config/shell.config';
import { reducers, metaReducers } from './core.state';
import { AppErrorHandler } from './error-handler/app-error-handler.service';
import { httpErrorInterceptor } from './http-interceptors/http-error.interceptor';
import { SettingsEffects } from './settings/settings.effects';
import { AppTitleStrategy } from './title/app-title.strategy';

const DEFAULT_TRANSLATION_PREFIXES = ['assets/shell/i18n/', 'assets/i18n/'];

export function provideShell(config: ShellConfig): EnvironmentProviders {
  const translationPrefixes =
    config.translationPrefixes ?? DEFAULT_TRANSLATION_PREFIXES;

  return makeEnvironmentProviders([
    { provide: SHELL_CONFIG, useValue: config },
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([httpErrorInterceptor])),
    { provide: ErrorHandler, useClass: AppErrorHandler },
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: { appearance: 'outline' }
    },
    provideNativeDateAdapter(),
    provideTranslateService({
      loader: provideTranslateMultiHttpLoader({
        resources: translationPrefixes.map((prefix) => ({
          prefix,
          suffix: '.json'
        }))
      }),
      fallbackLang: 'en',
      lang: 'en'
    }),
    provideAppInitializer(() => {
      inject(MatIconRegistry).setDefaultFontSetClass(
        'material-symbols-outlined'
      );
    }),
    { provide: TitleStrategy, useClass: AppTitleStrategy },
    provideStore(reducers, { metaReducers }),
    provideEffects([SettingsEffects]),
    ...(isDevMode()
      ? [
          provideStoreDevtools({
            name: 'Angular NgRx Material Starter',
            maxAge: 25
          })
        ]
      : [])
  ]);
}
