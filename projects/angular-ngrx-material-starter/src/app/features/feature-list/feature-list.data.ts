import { environment as env } from '../../../environments/environment';

export interface Feature {
  name: string;
  version?: string;
  description: string;
  github?: string;
  documentation: string;
  medium?: string;
}

export const features: Feature[] = [
  {
    name: 'Angular',
    version: env.versions.angular,
    description: 'anms.features.angular',
    github: 'https://github.com/angular/angular',
    documentation: 'https://angular.dev'
  },
  {
    name: 'Angular Material',
    version: env.versions.material,
    description: 'anms.features.angular-material',
    github: 'https://github.com/angular/components',
    documentation: 'https://material.angular.io'
  },
  {
    name: 'Angular CLI',
    version: env.versions.angularCli,
    description: 'anms.features.angular-cli',
    github: 'https://github.com/angular/angular-cli',
    documentation: 'https://angular.dev/tools/cli'
  },
  {
    name: 'NgRx',
    version: env.versions.ngrx,
    description: 'anms.features.ngrx',
    github: 'https://github.com/ngrx/platform',
    documentation: 'https://ngrx.io'
  },
  {
    name: 'RxJS',
    version: env.versions.rxjs,
    description: 'anms.features.rxjs',
    github: 'https://github.com/ReactiveX/rxjs',
    documentation: 'https://rxjs.dev'
  },
  {
    name: 'Bootstrap',
    version: env.versions.bootstrap,
    description: 'anms.features.bootstrap',
    github: 'https://github.com/twbs/bootstrap',
    documentation:
      'https://getbootstrap.com/docs/5.3/getting-started/introduction/'
  },
  {
    name: 'TypeScript',
    version: env.versions.typescript,
    description: 'anms.features.typescript',
    github: 'https://github.com/microsoft/TypeScript',
    documentation: 'https://www.typescriptlang.org/docs/'
  },
  {
    name: 'I18n',
    version: env.versions.ngxtranslate,
    description: 'anms.features.ngxtranslate',
    github: 'https://github.com/ngx-translate/core',
    documentation: 'https://github.com/ngx-translate/core'
  },
  {
    name: 'Font Awesome',
    version: env.versions.fontAwesome,
    description: 'anms.features.fontawesome',
    github: 'https://github.com/FortAwesome/Font-Awesome',
    documentation: 'https://fontawesome.com/icons'
  },
  {
    name: 'Vitest',
    version: env.versions.vitest,
    description: 'anms.features.vitest',
    github: 'https://github.com/vitest-dev/vitest',
    documentation: 'https://vitest.dev'
  },
  {
    name: 'Playwright',
    version: env.versions.playwright,
    description: 'anms.features.playwright',
    github: 'https://github.com/microsoft/playwright',
    documentation: 'https://playwright.dev'
  },
  {
    name: 'ESLint',
    version: env.versions.eslint,
    description: 'anms.features.eslint',
    github: 'https://github.com/eslint/eslint',
    documentation: 'https://eslint.org'
  },
  {
    name: 'Prettier',
    version: env.versions.prettier,
    description: 'anms.features.prettier',
    github: 'https://github.com/prettier/prettier',
    documentation: 'https://prettier.io'
  },
  {
    name: 'anms.features.themes.title',
    description: 'anms.features.themes.description',
    documentation: 'https://material.angular.io/guide/theming'
  },
  {
    name: 'anms.features.lazyloading.title',
    description: 'anms.features.lazyloading.description',
    documentation: 'https://angular.dev/guide/routing/loading-strategies'
  }
];
