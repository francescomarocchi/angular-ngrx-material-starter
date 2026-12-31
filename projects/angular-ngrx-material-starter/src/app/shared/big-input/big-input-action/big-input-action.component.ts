import {
  ChangeDetectionStrategy,
  Component,
  input,
  output
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'anms-big-input-action',
  templateUrl: './big-input-action.component.html',
  styleUrls: ['./big-input-action.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButtonModule, MatIconModule, FontAwesomeModule]
})
export class BigInputActionComponent {
  readonly disabled = input(false);
  readonly fontSet = input('');
  readonly fontIcon = input('');
  readonly faIcon = input<IconProp>();
  readonly label = input('');
  readonly color = input('');

  readonly action = output<void>();

  onClick(): void {
    this.action.emit();
  }
}
