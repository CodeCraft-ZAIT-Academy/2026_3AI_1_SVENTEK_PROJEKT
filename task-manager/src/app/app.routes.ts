
import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  {
    path: 'dashboard',
    title: 'Dashboard | TaskManager',
    loadComponent: () =>
      import('./features/dashboard/dashboard')
        .then(m => m.Dashboard)
  },

  {
    path: 'tasks',
    title: 'Moje úlohy | TaskManager',
    loadComponent: () =>
      import('./features/tasks/tasks')
        .then(m => m.Tasks)
  },

  {
    path: 'tasks/new',
    title: 'Nová úloha | TaskManager',
    loadComponent: () =>
      import('./features/task-form/task-form')
        .then(m => m.TaskForm)
  },

  {
    path: 'tasks/:id',
    title: 'Detail úlohy | TaskManager',
    loadComponent: () =>
      import('./features/task-detail/task-detail')
        .then(m => m.TaskDetail)
  },

  {
    path: '**',
    title: 'Stránka nenájdená | TaskManager',
    loadComponent: () =>
      import('./features/not-found/not-found')
        .then(m => m.NotFound)
  }

];
