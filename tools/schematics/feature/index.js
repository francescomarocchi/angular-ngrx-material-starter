const { SchematicsException, strings } = require('@angular-devkit/schematics');

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function buildTitle(name) {
  return strings
    .dasherize(name)
    .split('-')
    .filter(Boolean)
    .map(capitalize)
    .join(' ');
}

function filesFor(context) {
  const { name, className, propertyName, title, featureKey } = context;

  const component = `import { AsyncPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject
} from '@angular/core';
import { Store } from '@ngrx/store';

import { action${className}Load } from './${name}.actions';
import {
  select${className}Items,
  select${className}Loading
} from './${name}.selectors';

@Component({
  selector: 'anms-${name}',
  templateUrl: './${name}.component.html',
  styleUrl: './${name}.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe]
})
export class ${className}Component implements OnInit {
  private readonly store = inject(Store);

  readonly items$ = this.store.select(select${className}Items);
  readonly loading$ = this.store.select(select${className}Loading);

  ngOnInit(): void {
    this.store.dispatch(action${className}Load());
  }
}
`;

  const template = `<div class="container">
  <h1>${title}</h1>

  @if (items$ | async; as items) {
    <ul>
      @for (item of items; track item) {
        <li>{{ item }}</li>
      }
    </ul>
  }

  @if (loading$ | async) {
    <p>Loading...</p>
  }
</div>
`;

  const styles = `.container {
  margin-top: 20px;
}
`;

  const actions = `import { createAction, props } from '@ngrx/store';

export const action${className}Load = createAction('[${title}] Load');

export const action${className}LoadSuccess = createAction(
  '[${title}] Load Success',
  props<{ items: string[] }>()
);

export const action${className}LoadFailure = createAction(
  '[${title}] Load Failure',
  props<{ error: string }>()
);
`;

  const model = `export interface ${className}State {
  items: string[];
  loading: boolean;
  error: string | null;
}
`;

  const reducer = `import { Action, createReducer, on } from '@ngrx/store';

import {
  action${className}Load,
  action${className}LoadFailure,
  action${className}LoadSuccess
} from './${name}.actions';
import { ${className}State } from './${name}.model';

export const ${propertyName}FeatureKey = '${featureKey}';

export const initialState: ${className}State = {
  items: [],
  loading: false,
  error: null
};

const reducer = createReducer(
  initialState,
  on(action${className}Load, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(action${className}LoadSuccess, (state, { items }) => ({
    ...state,
    items,
    loading: false
  })),
  on(action${className}LoadFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);

export function ${propertyName}Reducer(
  state: ${className}State | undefined,
  action: Action
): ${className}State {
  return reducer(state, action);
}
`;

  const selectors = `import { createFeatureSelector, createSelector } from '@ngrx/store';

import { ${className}State } from './${name}.model';

export const select${className}State = createFeatureSelector<${className}State>(
  '${featureKey}'
);

export const select${className}Items = createSelector(
  select${className}State,
  (state) => state.items
);

export const select${className}Loading = createSelector(
  select${className}State,
  (state) => state.loading
);

export const select${className}Error = createSelector(
  select${className}State,
  (state) => state.error
);
`;

  const effects = `import { Service, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map } from 'rxjs';

import {
  action${className}Load,
  action${className}LoadSuccess
} from './${name}.actions';

@Service({ autoProvided: false })
export class ${className}Effects {
  private readonly actions$ = inject(Actions);

  load${className}$ = createEffect(() =>
    this.actions$.pipe(
      ofType(action${className}Load),
      map(() => action${className}LoadSuccess({ items: [] }))
    )
  );
}
`;

  const routes = `import { Routes } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';

import { ${className}Component } from './${name}.component';
import { ${className}Effects } from './${name}.effects';
import {
  ${propertyName}FeatureKey,
  ${propertyName}Reducer
} from './${name}.reducer';

export const routes: Routes = [
  {
    path: '',
    component: ${className}Component,
    providers: [
      provideState(${propertyName}FeatureKey, ${propertyName}Reducer),
      provideEffects([${className}Effects])
    ]
  }
];
`;

  const componentSpec = `import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';

import { ${className}Component } from './${name}.component';

describe('${className}Component', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [${className}Component],
      providers: [
        provideZonelessChangeDetection(),
        provideMockStore({
          initialState: {
            ${featureKey}: { items: [], loading: false, error: null }
          }
        })
      ]
    });
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(${className}Component);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
`;

  return {
    [`${name}.component.ts`]: component,
    [`${name}.component.html`]: template,
    [`${name}.component.scss`]: styles,
    [`${name}.component.spec.ts`]: componentSpec,
    [`${name}.routes.ts`]: routes,
    [`${name}.actions.ts`]: actions,
    [`${name}.model.ts`]: model,
    [`${name}.reducer.ts`]: reducer,
    [`${name}.selectors.ts`]: selectors,
    [`${name}.effects.ts`]: effects
  };
}

function addRoute(content, name, title) {
  const route = `  {
    path: '${name}',
    loadChildren: () =>
      import('./features/${name}/${name}.routes').then((m) => m.routes),
    title: '${title}'
  },
`;

  const wildcardMatch = /^[ \t]*\{\s*\n[ \t]*path: '\*\*'/m.exec(content);
  if (wildcardMatch) {
    const index = wildcardMatch.index;
    return content.slice(0, index) + route + content.slice(index);
  }

  const closingIndex = content.lastIndexOf(']);');
  if (closingIndex === -1) {
    throw new SchematicsException(
      'Could not find the routes array closing tag. Add the route manually.'
    );
  }

  const beforeClosing = content.slice(0, closingIndex).replace(/\s*$/, '');
  return `${beforeClosing}\n${route}${content.slice(closingIndex)}`;
}

function feature(options) {
  return (tree, context) => {
    if (!options.name) {
      throw new SchematicsException('Feature name is required.');
    }

    const workspacePath = '/angular.json';
    const workspaceContent = tree.read(workspacePath);
    if (!workspaceContent) {
      throw new SchematicsException('Could not find angular.json.');
    }

    const workspace = JSON.parse(workspaceContent.toString('utf8'));
    const projectName = options.project || 'frontend';
    const project = workspace.projects && workspace.projects[projectName];
    if (!project || project.projectType !== 'application') {
      throw new SchematicsException(
        `Application project "${projectName}" was not found in angular.json.`
      );
    }

    const name = strings.dasherize(options.name);
    const className = strings.classify(name);
    const propertyName = strings.camelize(name);
    const title = buildTitle(name);

    const featureRoot = `${project.sourceRoot}/app/features/${name}`;
    const files = filesFor({
      name,
      className,
      propertyName,
      title,
      featureKey: name
    });

    for (const [file, content] of Object.entries(files)) {
      tree.create(`${featureRoot}/${file}`, content);
    }

    const routesPath = `/${project.sourceRoot}/app/app-routing.routes.ts`;
    const routesContent = tree.read(routesPath);
    if (!routesContent) {
      throw new SchematicsException(
        `Could not find the application routes file at "${routesPath}".`
      );
    }

    tree.overwrite(
      routesPath,
      addRoute(routesContent.toString('utf8'), name, title)
    );

    context.logger.info(
      `Feature "${name}" generated in ${project.sourceRoot}/app/features/${name} and registered in ${routesPath}.`
    );

    return tree;
  };
}

module.exports = { feature };
module.exports.default = feature;
