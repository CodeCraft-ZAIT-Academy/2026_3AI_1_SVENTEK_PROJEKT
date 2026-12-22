
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { Task } from '../../core/services/task';
import { Task as TaskModel } from '../tasks/models/task';

@Component({
  selector: 'app-task-detail',
  imports: [RouterLink],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css',
})
export class TaskDetail implements OnInit {

  private taskService = inject(Task);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  task = signal<TaskModel | null>(null);
  loading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    console.log('ID úlohy:', id);

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage.set('Neplatné ID úlohy.');
      this.loading.set(false);
      return;
    }

    this.taskService.getTask(id).subscribe({
      next: (foundTask) => {
        console.log('Načítaná úloha:', foundTask);

        this.task.set(foundTask);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Chyba pri načítaní detailu:', error);

        this.errorMessage.set('Úlohu sa nepodarilo načítať.');
        this.loading.set(false);
      }
    });
  }

  deleteTask(): void {
    const currentTask = this.task();

    if (!currentTask) return;

    const confirmed = window.confirm(
      `Naozaj chceš vymazať úlohu "${currentTask.title}"?`
    );

    if (confirmed) {
      this.taskService.deleteTask(Number(currentTask.id));
      this.router.navigate(['/tasks']);
    }
  }
}
