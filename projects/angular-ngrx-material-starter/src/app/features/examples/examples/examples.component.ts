import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslatePipe } from '@ngx-translate/core';
import { Observable } from 'rxjs';

import { selectIsAuthenticated } from '../../../core/auth/auth.selectors';
import { ViewTransitionScopeDirective } from '../../../core/router/transition-scope.directive';
import { State } from '../examples.state';

@Component({
  selector: 'anms-examples',
  templateUrl: './examples.component.html',
  styleUrls: ['./examples.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    MatSelectModule,
    MatTabsModule,
    RouterModule,
    TranslatePipe,
    ViewTransitionScopeDirective
  ]
})
export class ExamplesComponent {
  private readonly store = inject<Store<State>>(Store);

  readonly isAuthenticated$: Observable<boolean> = this.store.select(
    selectIsAuthenticated
  );

  readonly examples = [
    { link: 'todos', label: 'anms.examples.menu.todos' },
    { link: 'theming', label: 'anms.examples.menu.theming' },
    { link: 'crud', label: 'anms.examples.menu.crud' },
    { link: 'form', label: 'anms.examples.menu.form' },
    { link: 'tables', label: 'anms.examples.menu.tables' },
    {
      link: 'notifications',
      label: 'anms.examples.menu.notifications'
    },
    {
      link: 'authenticated',
      label: 'anms.examples.menu.auth',
      auth: true
    }
  ];
}
