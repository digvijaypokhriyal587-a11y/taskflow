import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { api } from '../services/api';
import type { DummyTodo, Task } from '../types/task';

export function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const stateTask = (location.state as { task?: Task } | null)?.task;

  const [task, setTask] = useState<Task | null>(stateTask ?? null);
  const [loading, setLoading] = useState(!stateTask);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (stateTask || !id) return;
    let active = true;

    async function fetchOne() {
      setLoading(true);
      try {
        const { data } = await api.get<DummyTodo>(`/todos/${id}`);
        if (!active) return;
        setTask({
          id: String(data.id),
          title: data.todo,
          completed: data.completed,
          userId: data.userId,
        });
      } catch {
        if (active) setError('Task not found.');
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchOne();
    return () => {
      active = false;
    };
  }, [id, stateTask]);

  return (
    <section className="detail-card">
      <button type="button" onClick={() => navigate(-1)}>
        Back
      </button>
      {loading && <p>Loading task details...</p>}
      {error && <p className="error-text">{error}</p>}
      {task && (
        <>
          <h1>{task.title}</h1>
          <p>ID: {task.id}</p>
          <p>Status: {task.completed ? 'Done' : 'Active'}</p>
          <Link to="/tasks">Go to all tasks</Link>
        </>
      )}
    </section>
  );
}