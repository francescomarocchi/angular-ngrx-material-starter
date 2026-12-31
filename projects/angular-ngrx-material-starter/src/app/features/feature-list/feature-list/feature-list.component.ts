import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '@ngx-translate/core';

import { AnimationsService } from '../../../core/animations/animations.service';
import { Feature, features } from '../feature-list.data';

@Component({
  selector: 'anms-feature-list',
  templateUrl: './feature-list.component.html',
  styleUrls: ['./feature-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    FontAwesomeModule,
    TranslatePipe
  ]
})
export class FeatureListComponent {
  readonly animationsService = inject(AnimationsService);
  readonly features: Feature[] = features;
}
