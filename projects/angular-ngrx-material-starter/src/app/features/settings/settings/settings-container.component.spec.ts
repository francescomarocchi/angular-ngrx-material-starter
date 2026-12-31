import type { MockInstance } from 'vitest';
import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { By } from '@angular/platform-browser';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';

import {
  actionSettingsChangeAnimationsElements,
  actionSettingsChangeAnimationsPage,
  actionSettingsChangeAutoNightMode,
  actionSettingsChangeStickyHeader,
  actionSettingsChangeTheme
} from '../../../core/settings/settings.actions';
import { SettingsState } from '../../../core/settings/settings.model';
import { selectSettings } from '../../../core/settings/settings.selectors';
import { SettingsContainerComponent } from './settings-container.component';

describe('SettingsComponent', () => {
  let fixture: ComponentFixture<SettingsContainerComponent>;
  let store: MockStore;
  let dispatchSpy: MockInstance;

  const getThemeSelectArrow = () =>
    fixture.debugElement.queryAll(By.css('.mat-mdc-select-trigger'))[1];
  const getSelectOptions = () =>
    fixture.debugElement.queryAll(By.css('mat-option'));

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SettingsContainerComponent],
      providers: [
        provideMockStore(),
        provideNoopAnimations(),
        provideZonelessChangeDetection(),
        provideTranslateService()
      ]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    store.overrideSelector(selectSettings, {} as SettingsState);
    fixture = TestBed.createComponent(SettingsContainerComponent);
    fixture.detectChanges();
  });

  it('should dispatch change sticky header on sticky header toggle', () => {
    dispatchSpy = vi.spyOn(store, 'dispatch');
    const slider = fixture.debugElement.queryAll(
      By.directive(MatSlideToggle)
    )[0];

    slider.triggerEventHandler('change', { checked: false });
    fixture.detectChanges();

    expect(dispatchSpy).toHaveBeenCalledWith(
      actionSettingsChangeStickyHeader({ stickyHeader: false })
    );
  });

  it('should dispatch change theme action on theme selection', () => {
    dispatchSpy = vi.spyOn(store, 'dispatch');
    getThemeSelectArrow().triggerEventHandler('click', {});

    fixture.detectChanges();

    getSelectOptions()[1].triggerEventHandler('click', {});
    fixture.detectChanges();

    expect(dispatchSpy).toHaveBeenCalledWith(
      actionSettingsChangeTheme({ theme: 'LIGHT-THEME' })
    );
  });

  it('should dispatch change auto night mode on night mode toggle', () => {
    dispatchSpy = vi.spyOn(store, 'dispatch');
    const slider = fixture.debugElement.queryAll(
      By.directive(MatSlideToggle)
    )[1];

    slider.triggerEventHandler('change', { checked: false });
    fixture.detectChanges();

    expect(dispatchSpy).toHaveBeenCalledWith(
      actionSettingsChangeAutoNightMode({ autoNightMode: false })
    );
  });

  it('should dispatch change animations page', () => {
    dispatchSpy = vi.spyOn(store, 'dispatch');
    const slider = fixture.debugElement.queryAll(
      By.directive(MatSlideToggle)
    )[2];

    slider.triggerEventHandler('change', { checked: false });
    fixture.detectChanges();

    expect(dispatchSpy).toHaveBeenCalledWith(
      actionSettingsChangeAnimationsPage({ pageAnimations: false })
    );
  });

  it('should dispatch change animations elements', () => {
    dispatchSpy = vi.spyOn(store, 'dispatch');
    const slider = fixture.debugElement.queryAll(
      By.directive(MatSlideToggle)
    )[3];

    slider.triggerEventHandler('change', { checked: false });
    fixture.detectChanges();

    expect(dispatchSpy).toHaveBeenCalledWith(
      actionSettingsChangeAnimationsElements({ elementsAnimations: false })
    );
  });
});
