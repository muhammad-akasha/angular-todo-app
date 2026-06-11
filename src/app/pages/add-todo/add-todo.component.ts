import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-add-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-todo.component.html',
  styleUrl: './add-todo.component.css'
})
export class AddTodoComponent {
  title: string = '';
  description: string = '';
  errorMessage: string = '';

  constructor(
    private todoService: TodoService,
    private router: Router
  ) {}

  addTodo(): void {
    if (!this.title.trim()) {
      this.errorMessage = 'Title is required!';
      return;
    }

    if (!this.description.trim()) {
      this.errorMessage = 'Description is required!';
      return;
    }

    this.todoService.addTodo(this.title, this.description);
    this.router.navigate(['/']);
  }

  cancel(): void {
    this.router.navigate(['/']);
  }

  clearError(): void {
    this.errorMessage = '';
  }
}
