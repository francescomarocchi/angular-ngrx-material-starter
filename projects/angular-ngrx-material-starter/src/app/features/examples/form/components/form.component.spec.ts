import type { MockInstance } from 'vitest';
import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatCheckboxHarness } from '@angular/material/checkbox/testing';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerInputHarness } from '@angular/material/datepicker/testing';
import { MatInputHarness } from '@angular/material/input/testing';
import { MatSlideToggleHarness } from '@angular/material/slide-toggle/testing';
import { MatSliderHarness } from '@angular/material/slider/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { NotificationService } from '../../../../core/notifications/notification.service';
import { actionFormReset, actionFormUpdate } from '../form.actions';
import { Form } from '../form.model';
import { initialState } from '../form.reducer';
import { selectFormState } from '../form.selectors';
import { FormComponent } from './form.component';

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

const VALID_FORM: Form = {
  autosave: false,
  username: 'angular',
  password: 'ngrx',
  email: 'test@example.com',
  description: 'A valid description',
  requestGift: true,
  birthday: new Date(2000, 0, 2),
  rating: 5
};

describe('FormComponent', () => {
  let store: MockStore;
  let component: FormComponent;
  let fixture: ComponentFixture<FormComponent>;
  let dispatchSpy: MockInstance;
  let notificationSpy: MockInstance;
  let loader: HarnessLoader;

  const createComponent = (savedForm: Form = initialState.form) => {
    store.overrideSelector(selectFormState, { form: savedForm });
    fixture = TestBed.createComponent(FormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    loader = TestbedHarnessEnvironment.loader(fixture);
  };

  const getInput = async (id: string): Promise<MatInputHarness> => {
    const inputs = await loader.getAllHarnesses(MatInputHarness);
    for (const input of inputs) {
      if ((await input.getId()) === id) {
        return input;
      }
    }
    throw new Error(`Input not found: ${id}`);
  };

  const getButton = (text: string) =>
    loader.getHarness(MatButtonHarness.with({ text }));

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormComponent],
      providers: [
        provideMockStore(),
        NotificationService,
        provideNativeDateAdapter(),
        provideNoopAnimations(),
        provideZonelessChangeDetection(),
        provideTranslateService()
      ]
    });

    store = TestBed.inject(MockStore);
    dispatchSpy = vi.spyOn(store, 'dispatch');
    notificationSpy = vi.spyOn(TestBed.inject(NotificationService), 'info');
    createComponent();
  });

  it('saves the current form value', async () => {
    await (await getInput('username')).setValue('angular');
    await (await getButton('anms.examples.form.save')).click();

    expect(dispatchSpy).toHaveBeenCalledWith(
      actionFormUpdate({
        form: { ...EMPTY_FORM, username: 'angular' }
      })
    );
  });

  it('resets the form and dispatches the reset action', async () => {
    await (await getInput('username')).setValue('angular');
    await (await getButton('anms.examples.form.reset')).click();

    expect(dispatchSpy).toHaveBeenCalledWith(actionFormReset());
    expect(component.form.getRawValue()).toEqual(EMPTY_FORM);
    expect(component.form.dirty).toBe(false);
  });

  it('hydrates once from the store without overwriting local edits', () => {
    fixture.destroy();
    createComponent(VALID_FORM);

    expect(component.form.getRawValue()).toEqual(VALID_FORM);
    expect(dispatchSpy).not.toHaveBeenCalled();

    component.form.controls.username.setValue('local edit');
    expect(dispatchSpy).not.toHaveBeenCalled();
  });

  it('autosaves only while enabled', async () => {
    const toggle = await loader.getHarness(MatSlideToggleHarness);
    const username = await getInput('username');
    const saveButton = await getButton('anms.examples.form.save');

    await username.setValue('before autosave');
    expect(dispatchSpy).not.toHaveBeenCalled();

    await toggle.check();
    expect(dispatchSpy).toHaveBeenCalledTimes(1);
    expect(await saveButton.isDisabled()).toBe(true);

    await username.setValue('autosaved');
    expect(dispatchSpy).toHaveBeenCalled();
    expect(dispatchSpy).toHaveBeenLastCalledWith(
      actionFormUpdate({
        form: { ...EMPTY_FORM, username: 'autosaved', autosave: true }
      })
    );

    await toggle.uncheck();
    dispatchSpy.mockClear();
    await username.setValue('manual edit');
    expect(dispatchSpy).not.toHaveBeenCalled();
    expect(await saveButton.isDisabled()).toBe(false);
  });

  it('resets an autosaving form without dispatching an update', async () => {
    await (await loader.getHarness(MatSlideToggleHarness)).check();
    await (await getInput('username')).setValue('autosaved');
    dispatchSpy.mockClear();

    await (await getButton('anms.examples.form.reset')).click();

    expect(dispatchSpy).toHaveBeenCalledTimes(1);
    expect(dispatchSpy).toHaveBeenCalledWith(actionFormReset());
  });

  it('keeps Material checkbox, slider and datepicker values in the model', async () => {
    await (await loader.getHarness(MatCheckboxHarness)).check();
    const slider = await loader.getHarness(MatSliderHarness);
    await (await slider.getEndThumb()).setValue(7);
    await (
      await loader.getHarness(MatDatepickerInputHarness)
    ).setValue('1/2/2000');

    const value = component.form.getRawValue();
    expect(value.requestGift).toBe(true);
    expect(value.rating).toBe(7);
    expect(value.birthday).toEqual(new Date(2000, 0, 2));
  });

  it('does not submit an invalid form', async () => {
    await (await getInput('email')).setValue('not-an-email');

    component.submit();

    expect(dispatchSpy).not.toHaveBeenCalled();
    expect(notificationSpy).not.toHaveBeenCalled();
  });

  it('submits a valid form and notifies the user', async () => {
    component.form.setValue(VALID_FORM);

    component.submit();

    expect(dispatchSpy).toHaveBeenCalledWith(
      actionFormUpdate({ form: VALID_FORM })
    );
    expect(notificationSpy).toHaveBeenCalledTimes(1);
  });
});
