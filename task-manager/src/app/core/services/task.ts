
import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

import { Task as TaskModel } from '../../features/tasks/models/task';

@Injectable({
  providedIn: 'root'
})
export class Task {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/tasks';

  private tasksSignal = signal<TaskModel[]>([]);

  tasks = this.tasksSignal.asReadonly();

  totalTasks = computed(() => this.tasksSignal().length);

  completedTasks = computed(() =>
    this.tasksSignal().filter(task => task.status === 'Hotová').length
  );

  loadTasks(): void {
    this.http.get<TaskModel[]>(this.apiUrl).subscribe({
      next: tasks => {
        this.tasksSignal.set(tasks);

        console.table(
          tasks.map(task => ({
            id: task.id,
            title: task.title
          }))
        );
      },
      error: error => {
        console.error('Chyba pri načítaní úloh:', error);
      }
    });
  }

  getTask(id: string) {
    return this.http.get<TaskModel>(
      `${this.apiUrl}/${encodeURIComponent(id)}`
    );
  }

  addTask(task: Omit<TaskModel, 'id'>) {
    return this.http.post<TaskModel>(this.apiUrl, task).pipe(
      tap(savedTask => {
        this.tasksSignal.update(tasks => [
          ...tasks,
          savedTask
        ]);
      })
    );
  }

  updateTask(id: string, updatedTask: Omit<TaskModel, 'id'>) {
    return this.http.put<TaskModel>(
      `${this.apiUrl}/${encodeURIComponent(id)}`,
      {
        ...updatedTask,
        id
      }
    ).pipe(
      tap(savedTask => {
        this.tasksSignal.update(tasks =>
          tasks.map(task =>
            task.id === id ? savedTask : task
          )
        );
      })
    );
  }

  deleteTask(id: string): void {
    this.http.delete(
      `${this.apiUrl}/${encodeURIComponent(id)}`
    ).subscribe({
      next: () => {
        this.tasksSignal.update(tasks =>
          tasks.filter(task => task.id !== id)
        );
      },
      error: error => {
        console.error('Chyba pri mazaní úloh:', error);
      }
    });
  }
}
