import { Service, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { tap } from 'rxjs/operators';

import { LocalStorageService } from '../../../core/local-storage/local-storage.service';

import { actionFormUpdate } from './form.actions';

export const FORM_KEY = 'EXAMPLES.FORM';

@Service({ autoProvided: false })
export class FormEffects {
  private actions$ = inject(Actions);
  private localStorageService = inject(LocalStorageService);

  persistForm = createEffect(
    () =>
      this.actions$.pipe(
        ofType(actionFormUpdate),
        tap((action) =>
          this.localStorageService.setItem(FORM_KEY, {
            form: { ...action.form, password: '' }
          })
        )
      ),
    { dispatch: false }
  );
}
