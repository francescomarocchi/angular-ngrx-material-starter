import { Routes } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';

import { BooksEffects } from './features/examples/crud/books.effects';
import { FEATURE_NAME, reducers } from './features/examples/examples.state';
import { FormEffects } from './features/examples/form/form.effects';
import { TodosEffects } from './features/examples/todos/todos.effects';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'about',
    pathMatch: 'full'
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./features/about/about/about.component').then(
        (m) => m.AboutComponent
      ),
    title: 'anms.menu.about'
  },
  {
    path: 'feature-list',
    loadComponent: () =>
      import('./features/feature-list/feature-list/feature-list.component').then(
        (m) => m.FeatureListComponent
      ),
    title: 'anms.menu.features'
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./features/settings/settings/settings-container.component').then(
        (m) => m.SettingsContainerComponent
      ),
    title: 'anms.menu.settings'
  },
  {
    path: 'examples',
    loadChildren: () =>
      import('./features/examples/examples.routes').then((m) => m.routes),
    providers: [
      provideState(FEATURE_NAME, reducers),
      provideEffects([TodosEffects, BooksEffects, FormEffects])
    ]
  },
  {
    path: '**',
    redirectTo: 'about'
  }
];
