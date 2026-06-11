import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Todo {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos$ = new BehaviorSubject<Todo[]>([]);
  private readonly apiUrl = 'http://localhost:3000/todos';

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      this.loadTodos();
    }
  }

  getTodos(): Observable<Todo[]> {
    return this.todos$.asObservable();
  }

  private loadTodos(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.http.get<Todo[]>(this.apiUrl).subscribe({
      next: (todos) => {
        const parsedTodos = todos.map(todo => ({
          ...todo,
          createdAt: new Date(todo.createdAt)
        }));
        this.todos$.next(parsedTodos);
      },
      error: (err) => console.error('Error loading todos:', err)
    });
  }

  addTodo(title: string, description = ''): void {
    this.http.post<Todo>(this.apiUrl, { title }).subscribe({
      next: (newTodo) => {
        const currentTodos = this.todos$.value;
        const parsedTodo = {
          ...newTodo,
          createdAt: new Date(newTodo.createdAt)
        };
        this.todos$.next([parsedTodo, ...currentTodos]);
      },
      error: (err) => console.error('Error adding todo:', err)
    });
  }

  getTodoById(id: number | string): Todo | undefined {
    const numericId = typeof id === 'string' ? parseInt(id, 10) : id;
    return this.todos$.value.find(todo => todo.id === numericId);
  }

  updateTodo(id: number | string, title: string, description = ''): void {
    const numericId = typeof id === 'string' ? parseInt(id, 10) : id;
    this.http.put<Todo>(`${this.apiUrl}/${numericId}`, { title }).subscribe({
      next: (updatedTodo) => {
        const parsedTodo = {
          ...updatedTodo,
          createdAt: new Date(updatedTodo.createdAt)
        };
        const todos = this.todos$.value.map(todo =>
          todo.id === numericId ? parsedTodo : todo
        );
        this.todos$.next(todos);
      },
      error: (err) => console.error('Error updating todo:', err)
    });
  }

  deleteTodo(id: number | string): void {
    const numericId = typeof id === 'string' ? parseInt(id, 10) : id;
    this.http.delete<{ message: string }>(`${this.apiUrl}/${numericId}`).subscribe({
      next: () => {
        const todos = this.todos$.value.filter(todo => todo.id !== numericId);
        this.todos$.next(todos);
      },
      error: (err) => console.error('Error deleting todo:', err)
    });
  }

  toggleComplete(id: number | string): void {
    const numericId = typeof id === 'string' ? parseInt(id, 10) : id;
    const todo = this.todos$.value.find(t => t.id === numericId);
    if (!todo) return;

    this.http.put<Todo>(`${this.apiUrl}/${numericId}`, { completed: !todo.completed }).subscribe({
      next: (updatedTodo) => {
        const parsedTodo = {
          ...updatedTodo,
          createdAt: new Date(updatedTodo.createdAt)
        };
        const todos = this.todos$.value.map(t =>
          t.id === numericId ? parsedTodo : t
        );
        this.todos$.next(todos);
      },
      error: (err) => console.error('Error toggling complete:', err)
    });
  }
}
