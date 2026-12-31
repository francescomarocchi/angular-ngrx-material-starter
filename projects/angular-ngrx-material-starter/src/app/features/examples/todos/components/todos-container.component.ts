import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Store } from '@ngrx/store';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { CommonModule } from '@angular/common';

import { AnimationsService } from '../../../../core/animations/animations.service';
import { NotificationService } from '../../../../core/notifications/notification.service';
import { BigInputComponent } from '../../../../shared/big-input/big-input/big-input.component';
import { BigInputActionComponent } from '../../../../shared/big-input/big-input-action/big-input-action.component';
import { State } from '../../examples.state';
import * as todoActions from '../todos.actions';
import { Todo, TodosFilter } from '../todos.model';
import {
  selectRemoveDoneTodosDisabled,
  selectTodos,
  selectTodosFilter
} from '../todos.selectors';

@Component({
  selector: 'anms-todos',
  templateUrl: './todos-container.component.html',
  styleUrls: ['./todos-container.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatCheckboxModule,
    MatChipsModule,
    MatIconModule,
    MatMenuModule,
    MatTooltipModule,
    FontAwesomeModule,
    TranslatePipe,
    BigInputComponent,
    BigInputActionComponent
  ]
})
export class TodosContainerComponent {
  private readonly store = inject<Store<State>>(Store);
  private readonly snackBar = inject(MatSnackBar);
  private readonly translateService = inject(TranslateService);
  private readonly notificationService = inject(NotificationService);
  readonly animationsService = inject(AnimationsService);

  readonly todos$: Observable<Todo[]> = this.store.select(selectTodos);
  readonly filter$: Observable<TodosFilter> =
    this.store.select(selectTodosFilter);
  readonly removeDoneDisabled$: Observable<boolean> = this.store.select(
    selectRemoveDoneTodosDisabled
  );

  newTodo = '';

  get isAddTodoDisabled(): boolean {
    return this.newTodo.length < 4;
  }

  onNewTodoChange(event: Event): void {
    this.newTodo = (event.target as HTMLInputElement).value;
  }

  onNewTodoClear(): void {
    this.newTodo = '';
  }

  onAddTodo(): void {
    this.store.dispatch(todoActions.actionTodosAdd(this.newTodo));
    this.notificationService.info(
      this.translateService.instant('anms.examples.todos.added.notification', {
        name: this.newTodo
      })
    );
    this.newTodo = '';
  }

  onToggleTodo(todo: Todo): void {
    this.store.dispatch(todoActions.actionTodosToggle({ id: todo.id }));
    const newStatus = this.translateService.instant(
      `anms.examples.todos.filter.${todo.done ? 'active' : 'done'}`
    );
    const undo = this.translateService.instant('anms.examples.todos.undo');
    const toggledMessage = this.translateService.instant(
      'anms.examples.todos.toggle.notification',
      { name: todo.name }
    );

    this.snackBar
      .open(`${toggledMessage} ${newStatus}`, undo, {
        duration: 2500,
        panelClass: 'todos-notification-overlay'
      })
      .onAction()
      .pipe(take(1))
      .subscribe(() => this.onToggleTodo({ ...todo, done: !todo.done }));
  }

  onRemoveDoneTodos(): void {
    this.store.dispatch(todoActions.actionTodosRemoveDone());
    this.notificationService.info(
      this.translateService.instant('anms.examples.todos.remove.notification')
    );
  }

  onFilterTodos(filter: TodosFilter): void {
    this.store.dispatch(todoActions.actionTodosFilter({ filter }));
    const filterToMessage = this.translateService.instant(
      'anms.examples.todos.filter.notification'
    );
    const filterMessage = this.translateService.instant(
      `anms.examples.todos.filter.${filter.toLowerCase()}`
    );
    this.notificationService.info(`${filterToMessage} ${filterMessage}`);
  }
}
