import { Component, inject, OnInit, signal } from '@angular/core';
import { TodoService } from '../../services/todo-service';
import { TodoType } from '../../model/todo.type';
import { TodoItem } from '../todo-item/todo-item';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
  standalone: true,
  selector: 'app-todo',
  templateUrl: './todo.html',
  styleUrls: ['./todo.css'],
  imports: [TodoItem],
})
export class Todo implements OnInit {
  todoService = inject(TodoService);
  todoItems = signal<TodoType[]>([]);

  ngOnInit(): void {
    this.todoService
      .getTodoFromApi()
      .pipe(
        catchError(err => {
          console.error('Error fetching todos', err);
          return throwError(() => err);
        })
      )
      .subscribe((todos) => {
        this.todoItems.set(todos);
      });
  }

  updateTodoItem(todo: TodoType) {
    this.todoItems.update((e) => {
      return e.map((item) => {
        if (todo.id === item.id) {
          return {
            ...item,
            completed: !item.completed
          }
        }
        return item;
      }
      )
    }
    );
  }
}
