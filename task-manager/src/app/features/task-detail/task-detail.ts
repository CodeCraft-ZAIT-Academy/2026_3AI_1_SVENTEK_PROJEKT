
import { Component, OnInit, inject } from '@angular/core';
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

  task: TaskModel | null = null;

  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Neplatné ID úlohy.';
      this.loading = false;
      return;
    }

    this.taskService.getTask(id).subscribe({
      next: (foundTask) => {
        this.task = foundTask;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Úlohu sa nepodarilo načítať.';
        this.loading = false;
      }
    });
  }

  deleteTask(): void {
    if (!this.task) {
      return;
    }

    const confirmed = window.confirm(
      `Naozaj chceš vymazať úlohu "${this.task.title}"?`
    );

    if (confirmed) {
      this.taskService.deleteTask(this.task.id);
      this.router.navigate(['/tasks']);
    }
  }
}
