
export type TaskStatus = 'Čaká' | 'Prebieha' | 'Hotová';

export type TaskPriority = 'Nízka' | 'Stredná' | 'Vysoká';

export interface Task {
  id: number;
  title: string;
  description: string;
  category: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  createdAt: string;
}
