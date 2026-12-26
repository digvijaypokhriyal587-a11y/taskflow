import { useState } from 'react';
import type { FilterStatus, Task } from '../types/task';
import { AddTaskForm } from './AddTaskForm';
import { Header } from './Header';
import { TaskList } from './TaskList';
import { useLocalStorage } from '../hooks/useLocalStorage';

const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Review React 18 class slides', completed: true },
  { id: '2', title: 'Build typed TaskCard component', completed: false },
];

export function TaskBoard() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('taskflow.tasks.v1', INITIAL_TASKS);
  const [filter, setFilter] = useState<FilterStatus>('all');

  function handleAddTask(title: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };
    // Immutable update: creates a new array instead of mutating `tasks`
    setTasks((prevTasks) => [...prevTasks, newTask]);
  }

  function handleToggleTask(id: string) {
    // Immutable update: maps to a new array with a new object for the toggled task
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function handleDeleteTask(id: string) {
    // Immutable update: filters out the deleted task into a new array
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'done') return task.completed;
    return true;
  });

  function handleEditTask(id: string, newTitle: string) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    );
  }

  const openTaskCount = tasks.filter((task) => !task.completed).length;

  return (
    <main className="task-board">
      <Header
        title="TaskFlow"
        subtitle="React 18 + TypeScript • Assignment 1"
      />

      <AddTaskForm onAddTask={handleAddTask} />

      <div className="task-toolbar">
        <span className="open-count">
          {openTaskCount} {openTaskCount === 1 ? 'open task' : 'open tasks'}
        </span>

        <div className="filter-group" role="group" aria-label="Filter tasks">
          {(['all', 'active', 'done'] as const).map((status) => (
            <button
              key={status}
              type="button"
              className={filter === status ? 'active' : ''}
              onClick={() => setFilter(status)}
            >
              {status[0].toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

    <TaskList
        tasks={visibleTasks}
        onToggle={handleToggleTask}
        onDelete={handleDeleteTask}
        onEdit={handleEditTask}
      />
    </main>
  );
}