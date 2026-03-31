import React from 'react';
import { useForm } from 'react-hook-form';
import { useTodos } from '../Context/TodoContext';

type FormData = { title: string };

export default function AddTodoForm() {
  const { addTodo } = useTodos();
  const { register, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    await addTodo(data.title);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ marginBottom: 12 }}>
      <input {...register('title', { required: true })} placeholder="New todo" />
      <button type="submit" style={{ marginLeft: 8 }}>Add</button>
    </form>
  );
}
