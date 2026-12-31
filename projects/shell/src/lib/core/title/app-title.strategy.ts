import { DestroyRef, Service, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

import { SHELL_CONFIG } from '../../config/shell.config';

@Service({ autoProvided: false })
export class AppTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly translate = inject(TranslateService);
  private readonly config = inject(SHELL_CONFIG);
  private readonly destroyRef = inject(DestroyRef);
  private snapshot?: RouterStateSnapshot;

  constructor() {
    super();
    this.translate.onLangChange
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.applyTitle());
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.snapshot = snapshot;
    this.applyTitle();
  }

  private applyTitle(): void {
    const key = this.snapshot ? this.buildTitle(this.snapshot) : undefined;
    const appName = this.translate.instant(this.config.brand.longTitle);

    if (!key) {
      this.title.setTitle(appName);
      return;
    }

    this.translate.get(key).subscribe((translatedTitle) => {
      this.title.setTitle(`${translatedTitle} - ${appName}`);
    });
  }
}
