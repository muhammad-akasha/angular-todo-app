import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService, Todo } from '../../services/todo.service';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent implements OnInit {
  todos: Todo[] = [];
  title = '';
  errorMessage = '';
  editingTodo: Todo | null = null;
  deleteTodo: Todo | null = null;

  constructor(
    private todoService: TodoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.todoService.getTodos().subscribe(todos => {
      this.todos = todos;
      this.cdr.detectChanges();
    });
  }

  saveTodo(): void {
    this.errorMessage = '';

    if (!this.title.trim()) {
      this.errorMessage = 'Title is required!';
      return;
    }

    if (this.editingTodo) {
      this.todoService.updateTodo(this.editingTodo.id, this.title);
      this.resetForm();
      return;
    }

    this.todoService.addTodo(this.title);
    this.resetForm();
  }

  editTodo(todo: Todo): void {
    this.errorMessage = '';
    this.editingTodo = todo;
    this.title = todo.title;
    this.deleteTodo = null;
  }

  confirmDelete(todo: Todo): void {
    this.errorMessage = '';
    this.deleteTodo = todo;
  }

  cancelDelete(): void {
    this.deleteTodo = null;
  }

  deleteConfirmed(): void {
    if (!this.deleteTodo) {
      return;
    }

    const todoId = this.deleteTodo.id;
    this.todoService.deleteTodo(todoId);

    if (this.editingTodo?.id === todoId) {
      this.resetForm();
    }

    this.deleteTodo = null;
  }

  toggleComplete(id: number | string): void {
    this.todoService.toggleComplete(id);
  }

  resetForm(): void {
    this.editingTodo = null;
    this.title = '';
    this.errorMessage = '';
  }
}
