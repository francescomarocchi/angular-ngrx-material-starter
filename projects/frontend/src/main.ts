import { provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import {
  PreloadAllModules,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withPreloading,
  withViewTransitions
} from '@angular/router';
import { ShellConfig, provideShell } from '@anms/shell';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';

import { AppComponent } from './app/app.component';
import { authReducer } from './app/auth/auth.reducer';
import { AuthEffects } from './app/auth/auth.effects';
import { routes } from './app/app-routing.routes';
import { environment as env } from './environments/environment';

const shellConfig: ShellConfig = {
  brand: {
    logo: 'assets/logo.png',
    shortTitle: 'anms.title.short',
    longTitle: 'anms.title.long'
  },
  navigation: [
    { link: 'about', label: 'anms.menu.about' },
    { link: 'feature-list', label: 'anms.menu.features' },
    { link: 'examples', label: 'anms.menu.examples' }
  ],
  footerLinks: [
    { label: 'Angular', href: 'https://angular.dev' },
    { label: 'NgRx', href: 'https://ngrx.io' },
    { label: 'Material', href: 'https://material.angular.io' }
  ],
  version: {
    version: env.versions.app,
    envName: env.envName,
    isProd: env.production
  }
};

bootstrapApplication(AppComponent, {
  providers: [
    provideZonelessChangeDetection(),
    provideShell(shellConfig),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled'
      }),
      withPreloading(PreloadAllModules),
      withViewTransitions()
    ),
    provideState('auth', authReducer),
    provideEffects([AuthEffects])
  ]
}).catch((error) => console.error(error));
