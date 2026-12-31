import {
  EnvironmentProviders,
  ErrorHandler,
  inject,
  makeEnvironmentProviders,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners
} from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { TitleStrategy } from '@angular/router';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

import { environment } from '../../environments/environment';
import { AppErrorHandler } from './error-handler/app-error-handler.service';
import { httpErrorInterceptor } from './http-interceptors/http-error.interceptor';
import { APP_ICONS } from './icons';
import { AppTitleStrategy } from './title/app-title.strategy';

export function provideCore(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([httpErrorInterceptor])),
    { provide: ErrorHandler, useClass: AppErrorHandler },
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: { appearance: 'outline' }
    },
    provideNativeDateAdapter(),
    provideTranslateService({
      loader: provideTranslateHttpLoader({
        prefix: 'assets/i18n/',
        suffix: '.json'
      }),
      fallbackLang: 'en',
      lang: 'en'
    }),
    provideAppInitializer(() => inject(FaIconLibrary).addIcons(...APP_ICONS)),
    { provide: TitleStrategy, useClass: AppTitleStrategy },
    ...(environment.production
      ? []
      : [
          provideStoreDevtools({
            name: 'Angular NgRx Material Starter',
            maxAge: 25
          })
        ])
  ]);
}
