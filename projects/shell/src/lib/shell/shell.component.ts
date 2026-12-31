import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';
import { Store, select } from '@ngrx/store';
import { TranslatePipe } from '@ngx-translate/core';
import { Observable, map } from 'rxjs';

import { SHELL_CONFIG } from '../config/shell.config';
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
  selector: 'anms-shell',
  templateUrl: './shell.component.html',
  styleUrls: ['./shell.component.scss'],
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
    MatButtonModule,
    TranslatePipe,
    ViewTransitionScopeDirective
  ]
})
export class ShellComponent implements OnInit {
  readonly config = inject(SHELL_CONFIG);
  readonly year = new Date().getFullYear();
  readonly languages = LANGUAGES;
  readonly navigation = this.config.navigation;
  readonly navigationSideMenu = [
    ...this.config.navigation,
    { link: 'settings', label: 'anms.menu.settings' }
  ];
  readonly footerLinks = this.config.footerLinks ?? [];

  readonly isRtl$: Observable<boolean>;
  readonly stickyHeader$: Observable<boolean>;
  readonly language$: Observable<string>;
  readonly theme$: Observable<string>;

  private readonly store = inject<Store<AppState>>(Store);
  private readonly storageService = inject(LocalStorageService);

  constructor() {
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

  onLanguageSelect(event: MatSelectChange): void {
    this.store.dispatch(
      actionSettingsChangeLanguage({ language: event.value })
    );
  }
}
