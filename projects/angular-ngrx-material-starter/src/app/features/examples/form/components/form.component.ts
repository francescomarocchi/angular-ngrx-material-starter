import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSliderModule } from '@angular/material/slider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { map } from 'rxjs';

import { AnimationsService } from '../../../../core/animations/animations.service';
import { NotificationService } from '../../../../core/notifications/notification.service';
import { State } from '../../examples.state';
import { actionFormReset, actionFormUpdate } from '../form.actions';
import { Form } from '../form.model';
import { selectFormState } from '../form.selectors';

const EMPTY_FORM: Form = {
  autosave: false,
  username: '',
  password: '',
  email: '',
  description: '',
  requestGift: false,
  birthday: null,
  rating: 0
};

const TRANSLATION_KEYS = {
  title: 'anms.examples.form.title',
  subtitle: 'anms.examples.form.subtitle1',
  autosave: 'anms.examples.form.autosave',
  username: 'anms.examples.form.placeholder1',
  password: 'anms.examples.form.placeholder2',
  email: 'anms.examples.form.placeholder3',
  description: 'anms.examples.form.placeholder4',
  birthday: 'anms.examples.form.placeholder5',
  required: 'anms.examples.form.error1',
  invalidEmail: 'anms.examples.form.error2',
  minLength: 'anms.examples.form.error3',
  maxLength: 'anms.examples.form.error4',
  rating: 'anms.examples.form.text2',
  requestGift: 'anms.examples.form.text1',
  send: 'anms.examples.form.send',
  save: 'anms.examples.form.save',
  reset: 'anms.examples.form.reset'
};

type FormControls = {
  [K in keyof Form]: FormControl<Form[K]>;
};

@Component({
  selector: 'anms-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatSlideToggleModule,
    MatSliderModule,
    CdkTextareaAutosize
  ]
})
export class FormComponent {
  private readonly store = inject<Store<State>>(Store);
  private readonly translate = inject(TranslateService);
  private readonly notificationService = inject(NotificationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly fb = inject(FormBuilder);

  readonly animationsService = inject(AnimationsService);

  readonly translations = toSignal(
    this.translate.stream(Object.values(TRANSLATION_KEYS)).pipe(
      map((translations: Record<string, string>) => ({
        title: translations[TRANSLATION_KEYS.title],
        subtitle: translations[TRANSLATION_KEYS.subtitle],
        autosave: translations[TRANSLATION_KEYS.autosave],
        username: translations[TRANSLATION_KEYS.username],
        password: translations[TRANSLATION_KEYS.password],
        email: translations[TRANSLATION_KEYS.email],
        description: translations[TRANSLATION_KEYS.description],
        birthday: translations[TRANSLATION_KEYS.birthday],
        required: translations[TRANSLATION_KEYS.required],
        invalidEmail: translations[TRANSLATION_KEYS.invalidEmail],
        minLength: translations[TRANSLATION_KEYS.minLength],
        maxLength: translations[TRANSLATION_KEYS.maxLength],
        rating: translations[TRANSLATION_KEYS.rating],
        requestGift: translations[TRANSLATION_KEYS.requestGift],
        send: translations[TRANSLATION_KEYS.send],
        save: translations[TRANSLATION_KEYS.save],
        reset: translations[TRANSLATION_KEYS.reset]
      }))
    ),
    { initialValue: TRANSLATION_KEYS }
  );

  readonly form: FormGroup<FormControls> = this.fb.group<FormControls>({
    autosave: new FormControl(false, { nonNullable: true }),
    username: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(1000)
      ]
    }),
    requestGift: new FormControl(false, { nonNullable: true }),
    birthday: new FormControl<Date | null>(null, {
      validators: [Validators.required]
    }),
    rating: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1)]
    })
  });

  constructor() {
    const savedForm = this.store.selectSignal(selectFormState)().form;
    this.form.patchValue(
      {
        ...EMPTY_FORM,
        ...savedForm,
        birthday: savedForm.birthday ? new Date(savedForm.birthday) : null
      },
      { emitEvent: false }
    );

    this.form.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        if (this.form.controls.autosave.value) {
          this.update(this.form.getRawValue());
        }
      });
  }

  isInvalid(controlName: keyof FormControls): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  hasError(controlName: keyof FormControls, error: string): boolean {
    const control = this.form.controls[controlName];
    return control.hasError(error);
  }

  update(form: Form): void {
    this.store.dispatch(actionFormUpdate({ form: { ...form, password: '' } }));
  }

  save(): void {
    this.update(this.form.getRawValue());
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.save();
    const message = this.form.controls.requestGift.value
      ? 'anms.examples.form.text4'
      : 'anms.examples.form.text5';

    this.notificationService.info(
      `${this.translate.instant(message)} : ${this.translate.instant(
        'anms.examples.form.text6'
      )}`
    );
  }

  reset(): void {
    this.form.reset({ ...EMPTY_FORM }, { emitEvent: false });
    this.store.dispatch(actionFormReset());
  }
}
