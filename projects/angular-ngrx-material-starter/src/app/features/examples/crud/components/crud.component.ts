import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input
} from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslatePipe } from '@ngx-translate/core';
import { combineLatest, map, Observable } from 'rxjs';

import { AnimationsService } from '../../../../core/animations/animations.service';
import { State } from '../../examples.state';
import { actionBooksDeleteOne, actionBooksUpsertOne } from '../books.actions';
import { Book } from '../books.model';
import { selectAllBooks, selectBooksEntities } from '../books.selectors';

interface BookForm {
  id: FormControl<string>;
  title: FormControl<string>;
  author: FormControl<string>;
  description: FormControl<string>;
}

@Component({
  selector: 'anms-crud',
  templateUrl: './crud.component.html',
  styleUrls: ['./crud.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatDividerModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatTooltipModule,
    TranslatePipe
  ]
})
export class CrudComponent {
  private readonly store = inject<Store<State>>(Store);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  readonly animationsService = inject(AnimationsService);

  readonly id = input<string>();

  readonly bookFormGroup = this.fb.group<BookForm>({
    id: new FormControl(crypto.randomUUID(), { nonNullable: true }),
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    author: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  readonly books$: Observable<Book[]> = this.store.select(selectAllBooks);
  readonly selectedBook$: Observable<Book | undefined> = combineLatest([
    this.store.select(selectBooksEntities),
    toObservable(this.id)
  ]).pipe(map(([entities, id]) => (id ? entities[id] : undefined)));

  isEditing = false;

  select(book: Book): void {
    this.isEditing = false;
    this.router.navigate(['examples/crud', book.id]);
  }

  deselect(): void {
    this.isEditing = false;
    this.router.navigate(['examples/crud']);
  }

  edit(book: Book): void {
    this.isEditing = true;
    this.bookFormGroup.setValue(book);
  }

  addNew(): void {
    this.bookFormGroup.reset();
    this.bookFormGroup.setValue({
      id: crypto.randomUUID(),
      title: '',
      author: '',
      description: ''
    });
    this.isEditing = true;
  }

  cancelEditing(): void {
    this.isEditing = false;
  }

  delete(book: Book): void {
    this.store.dispatch(actionBooksDeleteOne({ id: book.id }));
    this.isEditing = false;
    this.router.navigate(['examples/crud']);
  }

  save(): void {
    if (this.bookFormGroup.valid) {
      const book = this.bookFormGroup.getRawValue();
      this.store.dispatch(actionBooksUpsertOne({ book }));
      this.isEditing = false;
      this.router.navigate(['examples/crud', book.id]);
    }
  }
}
