import { provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import {
  PreloadAllModules,
  provideRouter,
  withInMemoryScrolling,
  withPreloading,
  withViewTransitions
} from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideRouterStore } from '@ngrx/router-store';
import { provideStore } from '@ngrx/store';

import { AppComponent } from './app/app/app.component';
import { routes } from './app/app-routing.routes';
import { AuthEffects } from './app/core/auth/auth.effects';
import { provideCore } from './app/core/core.providers';
import { metaReducers, reducers } from './app/core/core.state';
import { SettingsEffects } from './app/core/settings/settings.effects';

bootstrapApplication(AppComponent, {
  providers: [
    provideZonelessChangeDetection(),
    provideCore(),
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled'
      }),
      withPreloading(PreloadAllModules),
      withViewTransitions()
    ),
    provideStore(reducers, { metaReducers }),
    provideRouterStore(),
    provideEffects([AuthEffects, SettingsEffects])
  ]
}).catch((error) => console.error(error));
