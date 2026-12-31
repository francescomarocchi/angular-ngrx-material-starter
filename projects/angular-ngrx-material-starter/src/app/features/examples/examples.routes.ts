import { Routes } from '@angular/router';

import { authGuard } from '../../core/auth/auth.guard';
import { AuthenticatedComponent } from './authenticated/authenticated.component';
import { CrudComponent } from './crud/components/crud.component';
import { ExamplesComponent } from './examples/examples.component';
import { FormComponent } from './form/components/form.component';
import { NotificationsComponent } from './notifications/components/notifications.component';
import { ParentComponent } from './theming/parent/parent.component';
import { TodosContainerComponent } from './todos/components/todos-container.component';

export const routes: Routes = [
  {
    path: '',
    component: ExamplesComponent,
    children: [
      {
        path: '',
        redirectTo: 'todos',
        pathMatch: 'full'
      },
      {
        path: 'todos',
        component: TodosContainerComponent,
        title: 'anms.examples.menu.todos'
      },
      {
        path: 'theming',
        component: ParentComponent,
        title: 'anms.examples.menu.theming'
      },
      {
        path: 'crud',
        redirectTo: 'crud/',
        pathMatch: 'full'
      },
      {
        path: 'crud/:id',
        component: CrudComponent,
        title: 'anms.examples.menu.crud'
      },
      {
        path: 'form',
        component: FormComponent,
        title: 'anms.examples.menu.form'
      },
      {
        path: 'notifications',
        component: NotificationsComponent,
        title: 'anms.examples.menu.notifications'
      },
      {
        path: 'tables',
        loadComponent: () =>
          import('./tables/components/tables.component').then(
            (m) => m.TablesComponent
          ),
        title: 'anms.examples.menu.tables'
      },
      {
        path: 'authenticated',
        component: AuthenticatedComponent,
        canActivate: [authGuard],
        title: 'anms.examples.menu.auth'
      }
    ]
  }
];
