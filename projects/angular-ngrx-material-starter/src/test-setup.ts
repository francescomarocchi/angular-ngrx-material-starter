import '@angular/compiler';

import { provideAppInitializer, inject } from '@angular/core';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';

import '@analogjs/vitest-angular/setup-snapshots';
import { setupTestBed } from '@analogjs/vitest-angular/setup-testbed';

import { APP_ICONS } from './app/core/icons';

setupTestBed({
  providers: [
    provideAppInitializer(() => inject(FaIconLibrary).addIcons(...APP_ICONS))
  ]
});
