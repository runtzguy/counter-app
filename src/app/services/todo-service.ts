import { Injectable, inject } from '@angular/core';
import { TodoType } from '../model/todo.type';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  http = inject(HttpClient);

  getTodoFromApi() {
    return this.http.get<Array<TodoType>>('https://jsonplaceholder.typicode.com/todos')
  }
}