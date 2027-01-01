import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const addTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Task title cannot be empty')
    .max(120, 'Keep task title under 120 characters'),
});

type AddTaskFormValues = z.infer<typeof addTaskSchema>;

interface AddTaskFormProps {
  onAddTask: (title: string) => void;
}

export function AddTaskForm({ onAddTask }: AddTaskFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddTaskFormValues>({
    resolver: zodResolver(addTaskSchema),
    defaultValues: { title: '' },
  });

  function onSubmit(values: AddTaskFormValues) {
    onAddTask(values.title);
    reset();
  }

  return (
    <form className="add-task-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <input
        type="text"
        placeholder="Add a new task..."
        aria-label="New task title"
        {...register('title')}
      />
      <button type="submit">Add</button>
      {errors.title && <p className="error-text">{errors.title.message}</p>}
    </form>
  );
}