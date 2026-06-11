import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TodoService, Todo } from '../../services/todo.service';

@Component({
  selector: 'app-delete-todo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './delete-todo.component.html',
  styleUrl: './delete-todo.component.css'
})
export class DeleteTodoComponent implements OnInit {
  todoId: string = '';
  todo: Todo | undefined;
  errorMessage: string = '';

  constructor(
    private todoService: TodoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.todoId = params['id'];
      this.todo = this.todoService.getTodoById(this.todoId);

      if (!this.todo) {
        this.errorMessage = 'Todo not found!';
      }
    });
  }

  confirmDelete(): void {
    if (this.todo) {
      this.todoService.deleteTodo(this.todoId);
      this.router.navigate(['/']);
    }
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}
