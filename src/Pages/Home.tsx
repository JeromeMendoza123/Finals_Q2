import React from 'react';
import AddTodoForm from '../Components/AddTodoForm';
import TodoList from '../Components/TodoList';

export default function Home() {
  return (
    <main style={{ padding: 16 }}>
      <h2>Todos</h2>
      <AddTodoForm />
      <TodoList />
    </main>
  );
}
