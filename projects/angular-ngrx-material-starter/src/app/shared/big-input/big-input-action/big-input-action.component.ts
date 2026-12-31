import {
  ChangeDetectionStrategy,
  Component,
  input,
  output
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { ThemePalette } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'anms-big-input-action',
  templateUrl: './big-input-action.component.html',
  styleUrls: ['./big-input-action.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButtonModule, MatIconModule]
})
export class BigInputActionComponent {
  readonly disabled = input(false);
  readonly icon = input('');
  readonly label = input('');
  readonly ariaLabel = input('');
  readonly color = input<ThemePalette>();

  readonly action = output<void>();

  onClick(): void {
    this.action.emit();
  }
}
