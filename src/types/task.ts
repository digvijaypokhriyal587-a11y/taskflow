export type FilterStatus = 'all' | 'active' | 'done';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  userId?: number;
}

export interface AuthUser {
  id: number;
  username: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  token: string;
}

export interface DummyTodo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export interface DummyTodosResponse {
  todos: DummyTodo[];
  total: number;
  skip: number;
  limit: number;
}