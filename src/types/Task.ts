export type Priority = 1 | 2 | 3 | 4;

export type Task = {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
  labels: string[];
  completed: boolean;
};