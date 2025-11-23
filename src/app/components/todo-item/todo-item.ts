import { Component, input, output } from '@angular/core';
import { TodoType } from '../../model/todo.type';
import { HighlightCompletedTodo } from '../../directives/highlight-completed-todo';

@Component({
  selector: 'app-todo-item',
  imports: [HighlightCompletedTodo],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItem {
  todo = input.required<TodoType>()
  todoToggle = output<TodoType>()

  todoClicked() {
    this.todoToggle.emit(this.todo())
  }
}
