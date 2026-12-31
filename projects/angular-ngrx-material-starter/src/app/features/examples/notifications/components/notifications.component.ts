import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { TranslatePipe } from '@ngx-translate/core';

import { AnimationsService } from '../../../../core/animations/animations.service';
import { NotificationService } from '../../../../core/notifications/notification.service';

@Component({
  selector: 'anms-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButtonModule, TranslatePipe]
})
export class NotificationsComponent {
  private readonly notificationService = inject(NotificationService);
  readonly animationsService = inject(AnimationsService);

  default(): void {
    this.notificationService.default('Default message');
  }

  info(): void {
    this.notificationService.info('Info message');
  }

  success(): void {
    this.notificationService.success('Success message');
  }

  warn(): void {
    this.notificationService.warn('Warning message');
  }

  error(): void {
    this.notificationService.error('Error message');
  }
}
