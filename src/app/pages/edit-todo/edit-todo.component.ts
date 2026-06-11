import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TodoService, Todo } from '../../services/todo.service';

@Component({
  selector: 'app-edit-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-todo.component.html',
  styleUrl: './edit-todo.component.css'
})
export class EditTodoComponent implements OnInit {
  title: string = '';
  description: string = '';
  todoId: string = '';
  errorMessage: string = '';
  todo: Todo | undefined;

  constructor(
    private todoService: TodoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.todoId = params['id'];
      this.todo = this.todoService.getTodoById(this.todoId);

      if (this.todo) {
        this.title = this.todo.title;
        this.description = this.todo.description || '';
      } else {
        this.errorMessage = 'Todo not found!';
      }
    });
  }

  updateTodo(): void {
    if (!this.title.trim()) {
      this.errorMessage = 'Title is required!';
      return;
    }

    if (!this.description.trim()) {
      this.errorMessage = 'Description is required!';
      return;
    }

    this.todoService.updateTodo(this.todoId, this.title, this.description);
    this.router.navigate(['/']);
  }

  cancel(): void {
    this.router.navigate(['/']);
  }

  clearError(): void {
    this.errorMessage = '';
  }
}
