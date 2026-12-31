import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Store, select } from '@ngrx/store';
import { TranslatePipe } from '@ngx-translate/core';
import { Observable, map } from 'rxjs';

import { environment as env } from '../../environments/environment';
import { authLogin, authLogout } from '../core/auth/auth.actions';
import { selectIsAuthenticated } from '../core/auth/auth.selectors';
import { AppState } from '../core/core.state';
import { LocalStorageService } from '../core/local-storage/local-storage.service';
import { ViewTransitionScopeDirective } from '../core/router/transition-scope.directive';
import { actionSettingsChangeLanguage } from '../core/settings/settings.actions';
import { LANGUAGES, RTL_LANGUAGES } from '../core/settings/settings.model';
import {
  selectEffectiveTheme,
  selectSettingsLanguage,
  selectSettingsStickyHeader
} from '../core/settings/settings.selectors';

@Component({
  selector: 'anms-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatMenuModule,
    MatIconModule,
    MatSelectModule,
    MatSnackBarModule,
    MatButtonModule,
    FontAwesomeModule,
    TranslatePipe,
    ViewTransitionScopeDirective
  ]
})
export class AppComponent implements OnInit {
  readonly isProd = env.production;
  readonly envName = env.envName;
  readonly version = env.versions.app;
  readonly year = new Date().getFullYear();
  readonly logo = 'assets/logo.png';
  readonly languages = LANGUAGES;
  readonly navigation = [
    { link: 'about', label: 'anms.menu.about' },
    { link: 'feature-list', label: 'anms.menu.features' },
    { link: 'examples', label: 'anms.menu.examples' }
  ];
  readonly navigationSideMenu = [
    ...this.navigation,
    { link: 'settings', label: 'anms.menu.settings' }
  ];

  readonly isAuthenticated$: Observable<boolean>;
  readonly isRtl$: Observable<boolean>;
  readonly stickyHeader$: Observable<boolean>;
  readonly language$: Observable<string>;
  readonly theme$: Observable<string>;

  private readonly store = inject<Store<AppState>>(Store);
  private readonly storageService = inject(LocalStorageService);

  constructor() {
    this.isAuthenticated$ = this.store.pipe(select(selectIsAuthenticated));
    this.stickyHeader$ = this.store.pipe(select(selectSettingsStickyHeader));
    this.language$ = this.store.pipe(select(selectSettingsLanguage));
    this.theme$ = this.store.pipe(select(selectEffectiveTheme));
    this.isRtl$ = this.language$.pipe(
      map((language) => (RTL_LANGUAGES as readonly string[]).includes(language))
    );
  }

  ngOnInit(): void {
    this.storageService.testLocalStorage();
  }

  onLoginClick(): void {
    this.store.dispatch(authLogin());
  }

  onLogoutClick(): void {
    this.store.dispatch(authLogout());
  }

  onLanguageSelect(event: MatSelectChange): void {
    this.store.dispatch(
      actionSettingsChangeLanguage({ language: event.value })
    );
  }
}
