const packageJson = require('../../../../package.json');

export const environment = {
  appName: 'Angular NgRx Material Starter',
  envName: 'PROD',
  production: true,
  versions: {
    app: packageJson.version,
    angular: packageJson.dependencies['@angular/core'],
    angularCli: packageJson.devDependencies['@angular/cli'],
    ngrx: packageJson.dependencies['@ngrx/store'],
    material: packageJson.dependencies['@angular/material'],
    bootstrap: packageJson.dependencies.bootstrap,
    rxjs: packageJson.dependencies.rxjs,
    ngxtranslate: packageJson.dependencies['@ngx-translate/core'],
    fontAwesome: packageJson.dependencies['@fortawesome/fontawesome-svg-core'],
    typescript: packageJson.devDependencies.typescript,
    vitest: packageJson.devDependencies.vitest,
    playwright: packageJson.devDependencies['@playwright/test'],
    eslint: packageJson.devDependencies.eslint,
    prettier: packageJson.devDependencies.prettier
  }
};
