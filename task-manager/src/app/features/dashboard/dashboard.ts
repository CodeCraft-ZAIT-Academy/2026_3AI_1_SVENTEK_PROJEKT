
import { Component, inject, OnInit } from '@angular/core';
import { Task } from '../../core/services/task';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  private taskService = inject(Task);

  tasks = this.taskService.tasks;
  totalTasks = this.taskService.totalTasks;
  completedTasks = this.taskService.completedTasks;

  pendingTasks = () =>
    this.tasks().filter(task => task.status === 'Čaká').length;

  inProgressTasks = () =>
    this.tasks().filter(task => task.status === 'Prebieha').length;

  ngOnInit(): void {
    this.taskService.loadTasks();
  }
}

