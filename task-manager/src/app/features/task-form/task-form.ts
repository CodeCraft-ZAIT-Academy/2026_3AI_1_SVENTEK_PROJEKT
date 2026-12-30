
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { Task } from '../../core/services/task';

import {
  Task as TaskModel,
  TaskStatus,
  TaskPriority
} from '../tasks/models/task';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm implements OnInit {

  private taskService = inject(Task);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  editMode = false;
  taskId: string | null = null;

  loading = false;
  errorMessage = '';

  categories = ['Škola', 'Práca', 'Osobné', 'Iné'];

  statuses: TaskStatus[] = [
    'Čaká',
    'Prebieha',
    'Hotová'
  ];

  priorities: TaskPriority[] = [
    'Nízka',
    'Stredná',
    'Vysoká'
  ];

  categoryDropdownOpen = false;
  statusDropdownOpen = false;
  priorityDropdownOpen = false;

  task: Omit<TaskModel, 'id'> = {
    title: '',
    description: '',
    category: 'Škola',
    status: 'Čaká',
    priority: 'Stredná',
    dueDate: '',
    createdAt: new Date().toISOString().slice(0, 10)
  };

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.editMode = true;
      this.taskId = id;
      this.loading = true;

      this.taskService.getTask(this.taskId).subscribe({
        next: (foundTask) => {
          const { id, ...taskData } = foundTask;

          this.task = taskData;
          this.loading = false;
        },
        error: (error) => {
          console.error('Chyba pri načítaní úlohy:', error);
          this.errorMessage = 'Úlohu sa nepodarilo načítať.';
          this.loading = false;
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/tasks']);
  }

  onSubmit(): void {
    this.errorMessage = '';

    if (this.editMode && this.taskId !== null) {
      this.taskService.updateTask(this.taskId, this.task).subscribe({
        next: () => {
          this.router.navigate(['/tasks']);
        },
        error: () => {
          this.errorMessage = 'Úlohu sa nepodarilo upraviť. Skús to znova.';
        }
      });
    } else {
      this.taskService.addTask(this.task).subscribe({
        next: () => {
          this.router.navigate(['/tasks']);
        },
        error: () => {
          this.errorMessage = 'Úlohu sa nepodarilo uložiť. Skús to znova.';
        }
      });
    }
  }
}
