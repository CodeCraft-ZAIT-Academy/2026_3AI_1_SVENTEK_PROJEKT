import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Task } from '../../core/services/task';

import {
  Task as TaskItem,
  TaskStatus,
  TaskPriority
} from './models/task';

@Component({
  selector: 'app-tasks',
  imports: [RouterLink],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {

  private taskService = inject(Task);

  tasks = this.taskService.tasks;

  searchTerm = signal('');

  statusFilter = signal<TaskStatus | 'Všetky'>('Všetky');

  priorityFilter = signal<TaskPriority | 'Všetky'>('Všetky');

  statuses: (TaskStatus | 'Všetky')[] = [
    'Všetky',
    'Čaká',
    'Prebieha',
    'Hotová'
  ];

  priorities: (TaskPriority | 'Všetky')[] = [
    'Všetky',
    'Nízka',
    'Stredná',
    'Vysoká'
  ];

  statusDropdownOpen = signal(false);

  priorityDropdownOpen = signal(false);

  filteredTasks = computed(() => {
    const search = this.searchTerm().toLowerCase().trim();

    return this.tasks()
      .filter((task: TaskItem) => {

        const matchesSearch =
          task.title.toLowerCase().includes(search) ||
          task.description.toLowerCase().includes(search) ||
          task.category.toLowerCase().includes(search);

        const matchesStatus =
          this.statusFilter() === 'Všetky' ||
          task.status === this.statusFilter();

        const matchesPriority =
          this.priorityFilter() === 'Všetky' ||
          task.priority === this.priorityFilter();

        return matchesSearch && matchesStatus && matchesPriority;
      })
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  });



  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
  }

  selectStatus(status: TaskStatus | 'Všetky'): void {
    this.statusFilter.set(status);
    this.statusDropdownOpen.set(false);
  }

  selectPriority(priority: TaskPriority | 'Všetky'): void {
    this.priorityFilter.set(priority);
    this.priorityDropdownOpen.set(false);
  }

  clearFilters(): void {
    this.searchTerm.set('');
    this.statusFilter.set('Všetky');
    this.priorityFilter.set('Všetky');

    this.statusDropdownOpen.set(false);
    this.priorityDropdownOpen.set(false);
  }

    ngOnInit(): void {
    this.taskService.loadTasks();
  }
}
