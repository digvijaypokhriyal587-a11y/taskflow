export type FilterStatus = 'all' | 'active' | 'done';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
}