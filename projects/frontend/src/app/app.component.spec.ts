import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SHELL_CONFIG } from '@anms/shell';
import { provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { AppComponent } from './app.component';
import { selectIsAuthenticated } from './auth/auth.selectors';

describe('AppComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        {
          provide: SHELL_CONFIG,
          useValue: {
            brand: {
              logo: 'assets/logo.png',
              shortTitle: 'anms.title.short',
              longTitle: 'anms.title.long'
            },
            navigation: []
          }
        },
        provideRouter([]),
        provideMockStore({
          selectors: [{ selector: selectIsAuthenticated, value: false }]
        }),
        provideTranslateService(),
        provideZonelessChangeDetection()
      ]
    });
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
