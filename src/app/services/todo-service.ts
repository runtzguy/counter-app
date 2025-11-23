import { Injectable, inject } from '@angular/core';
import { TodoType } from '../model/todo.type';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  http = inject(HttpClient);

  todoItems: Array<TodoType> = [
    {
      title: 'groceries',
      id: 0,
      userId: 1,
      completed: false
    },
    {
      title: 'car wash',
      id: 1,
      userId: 1,
      completed: false
    },
  ]

  getTodoFromApi() {
    return this.http.get<Array<TodoType>>('https://jsonplaceholder.typicode.com/todos')
  }
}
