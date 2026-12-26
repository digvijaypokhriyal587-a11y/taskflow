import { useState, type FormEvent } from 'react';
import type { Task } from '../types/task';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newTitle: string) => void;
}

export function TaskCard({ task, onToggle, onDelete, onEdit }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = draftTitle.trim();
    if (!trimmed) {
      return;
    }
    onEdit(task.id, trimmed);
    setIsEditing(false);
  }

  function handleCancel() {
    setDraftTitle(task.title);
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <li className="task-card">
        <form className="edit-task-form" onSubmit={handleSave}>
          <input
            type="text"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            autoFocus
            aria-label="Edit task title"
          />
          <button type="submit" className="task-save-btn">
            Save
          </button>
          <button
            type="button"
            className="task-cancel-btn"
            onClick={handleCancel}
          >
            Cancel
          </button>
        </form>
      </li>
    );
  }

  return (
    <li className={`task-card ${task.completed ? 'completed' : ''}`}>
      <label className="task-card-label">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span onDoubleClick={() => setIsEditing(true)}>{task.title}</span>
      </label>

      <div className="task-actions">
        <button
          type="button"
          className="task-edit-btn"
          onClick={() => setIsEditing(true)}
          aria-label={`Edit ${task.title}`}
        >
          Edit
        </button>
        <button
          type="button"
          className="task-delete-btn"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete ${task.title}`}
        >
          Delete
        </button>
      </div>
    </li>
  );
}