import { Service } from '@angular/core';

const APP_PREFIX = 'ANMS-';

@Service()
export class LocalStorageService {
  static loadInitialState(): Record<string, unknown> {
    return Object.keys(localStorage).reduce(
      (state: Record<string, unknown>, storageKey) => {
        if (!storageKey.includes(APP_PREFIX)) {
          return state;
        }

        const stateKeys = storageKey
          .replace(APP_PREFIX, '')
          .toLowerCase()
          .split('.')
          .map((key) =>
            key
              .split('-')
              .map((token, index) =>
                index === 0
                  ? token
                  : token.charAt(0).toUpperCase() + token.slice(1)
              )
              .join('')
          );

        let currentStateRef: Record<string, unknown> = state;
        stateKeys.forEach((key, index) => {
          if (index === stateKeys.length - 1) {
            currentStateRef[key] = JSON.parse(
              localStorage.getItem(storageKey) ?? '{}'
            );
            return;
          }
          currentStateRef[key] = currentStateRef[key] ?? {};
          currentStateRef = currentStateRef[key] as Record<string, unknown>;
        });
        return state;
      },
      {}
    );
  }

  setItem(key: string, value: unknown): void {
    localStorage.setItem(`${APP_PREFIX}${key}`, JSON.stringify(value));
  }

  getItem<T = unknown>(key: string): T {
    return JSON.parse(localStorage.getItem(`${APP_PREFIX}${key}`) ?? '{}') as T;
  }

  removeItem(key: string): void {
    localStorage.removeItem(`${APP_PREFIX}${key}`);
  }

  /** Tests that localStorage exists, can be written to, and read from. */
  testLocalStorage(): void {
    const testValue = 'testValue';
    const testKey = 'testKey';
    const errorMessage = 'localStorage did not return expected value';

    this.setItem(testKey, testValue);
    const retrievedValue = this.getItem<string>(testKey);
    this.removeItem(testKey);

    if (retrievedValue !== testValue) {
      throw new Error(errorMessage);
    }
  }
}
