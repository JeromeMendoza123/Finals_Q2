import React from 'react';
import { useForm } from 'react-hook-form';
import type { Todo } from '../types';
import { useTodos } from '../Context/TodoContext';

export default function EditTodoModal({ todo, onClose }: { todo: Todo; onClose: () => void }) {
  const { updateTodo } = useTodos();
  const { register, handleSubmit } = useForm<Todo>({ defaultValues: todo });

  const onSubmit = async (data: Todo) => {
    await updateTodo(todo.id, data);
    onClose();
  };

  return (
    <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.3)' }}>
      <form onSubmit={handleSubmit(onSubmit)} style={{ background: '#fff', padding: 16, minWidth: 260 }}>
        <div style={{ marginBottom: 8 }}>
          <input {...register('title', { required: true })} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>
            <input type="checkbox" {...register('completed')} /> Completed
          </label>
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit">Save</button>
        </div>
      </form>
    </div>
  );
}
