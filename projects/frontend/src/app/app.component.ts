import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Store } from '@ngrx/store';
import { TranslatePipe } from '@ngx-translate/core';
import { ShellComponent } from '@anms/shell';
import { Observable } from 'rxjs';

import { authLogin, authLogout } from './auth/auth.actions';
import { selectIsAuthenticated } from './auth/auth.selectors';
import { AppState } from './app.state';

@Component({
  selector: 'anms-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    AsyncPipe,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    ShellComponent,
    TranslatePipe
  ]
})
export class AppComponent {
  private readonly store = inject<Store<AppState>>(Store);

  readonly isAuthenticated$: Observable<boolean> = this.store.select(
    selectIsAuthenticated
  );

  onLoginClick(): void {
    this.store.dispatch(authLogin());
  }

  onLogoutClick(): void {
    this.store.dispatch(authLogout());
  }
}
