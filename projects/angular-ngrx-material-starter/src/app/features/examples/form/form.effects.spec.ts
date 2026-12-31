import type { Mocked } from 'vitest';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { getEffectsMetadata } from '@ngrx/effects';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { ReplaySubject } from 'rxjs';

import { LocalStorageService } from '../../../core/local-storage/local-storage.service';

import { FORM_KEY, FormEffects } from './form.effects';
import { Form } from './form.model';
import { actionFormUpdate } from './form.actions';

describe('FormEffects', () => {
  let localStorageService: Mocked<LocalStorageService>;
  let actions$: ReplaySubject<Action>;
  let effect: FormEffects;

  beforeEach(() => {
    actions$ = new ReplaySubject<Action>(1);
    localStorageService = {
      setItem: vi.fn()
    } as unknown as Mocked<LocalStorageService>;

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        FormEffects,
        { provide: LocalStorageService, useValue: localStorageService },
        provideMockActions(() => actions$)
      ]
    });

    effect = TestBed.inject(FormEffects);
  });

  describe('persistForm', () => {
    it('should not dispatch any action', () => {
      const metadata = getEffectsMetadata(effect);

      expect(metadata.persistForm?.dispatch).toEqual(false);
    });

    it('should persist the form on update', () => {
      const form: Form = {
        autosave: false,
        username: 'test',
        password: 'test',
        email: 'test@test.test',
        description: 'It is a test.',
        requestGift: true,
        birthday: new Date(),
        rating: 10
      };

      effect.persistForm.subscribe();
      actions$.next(actionFormUpdate({ form }));

      expect(localStorageService.setItem).toHaveBeenCalledWith(FORM_KEY, {
        form: { ...form, password: '' }
      });
    });
  });
});
