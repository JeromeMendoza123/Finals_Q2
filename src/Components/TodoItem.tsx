import React, { useState } from 'react';
import type { Todo } from '../types';
import { useTodos } from '../Context/TodoContext';
import EditTodoModal from './EditTodoModal';

export default function TodoItem({ todo }: { todo: Todo }) {
  const { updateTodo, deleteTodo } = useTodos();
  const [editing, setEditing] = useState(false);

  const toggle = async () => {
    await updateTodo(todo.id, { ...todo, completed: !todo.completed });
  };

  return (
    <li style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
      <input type="checkbox" checked={todo.completed} onChange={toggle} />
      <span style={{ textDecoration: todo.completed ? 'line-through' : 'none', flex: 1 }}>{todo.title}</span>
      <button onClick={() => setEditing(true)}>Edit</button>
      <button onClick={() => deleteTodo(todo.id)}>Delete</button>
      {editing && <EditTodoModal todo={todo} onClose={() => setEditing(false)} />}
    </li>
  );
}
