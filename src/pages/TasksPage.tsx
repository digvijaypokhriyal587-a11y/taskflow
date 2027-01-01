import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { api } from '../services/api';
import type { DummyTodosResponse, FilterStatus, Task } from '../types/task';
import { Header } from '../components/Header';
import { AddTaskForm } from '../components/AddTaskForm';

export function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadTodos() {
      setLoading(true);
      setError(null);
      try {
        const { data } = await api.get<DummyTodosResponse>('/todos?limit=10');
        if (!active) return;
        const mapped: Task[] = data.todos.map((item) => ({
          id: String(item.id),
          title: item.todo,
          completed: item.completed,
          userId: item.userId,
        }));
        setTasks(mapped);
      } catch {
        if (active) setError('Failed to load tasks from API.');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadTodos();
    return () => {
      active = false;
    };
  }, []);

  function handleAddTask(title: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };
    setTasks((prev) => [newTask, ...prev]);
  }

  function handleToggleTask(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function handleDeleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'done') return task.completed;
    return true;
  });

  const openCount = tasks.filter((task) => !task.completed).length;

  return (
    <section className="task-board">
      <Header title="TaskFlow" subtitle="Routes, Auth & DummyJSON API" />
      <AddTaskForm onAddTask={handleAddTask} />

      <div className="task-toolbar">
        <span>{openCount} open tasks</span>
        <div className="filter-group">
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

      {loading && <p>Loading tasks...</p>}
      {!loading && error && <p className="error-text">{error}</p>}
      {!loading && !error && visibleTasks.length === 0 && (
        <p className="empty-state">No tasks match this view.</p>
      )}

      {!loading && !error && visibleTasks.length > 0 && (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <li key={task.id} className="task-card">
              <label>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task.id)}
                />
                <span className={task.completed ? 'done' : ''}>{task.title}</span>
              </label>
              <div className="task-actions">
                <Link to={`/tasks/${task.id}`} state={{ task }}>
                  Details
                </Link>
                <button type="button" onClick={() => handleDeleteTask(task.id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}