import React from 'react';
import { useTodos } from '../Context/TodoContext';
import TodoItem from './TodoItem';

export default function TodoList() {
  const { todos, loading, error } = useTodos();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <ul>
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
