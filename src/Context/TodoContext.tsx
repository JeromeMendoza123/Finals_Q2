import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/axios';
import type { Todo } from '../types';

type TodoContextType = {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  fetchTodos: () => Promise<void>;
  addTodo: (title: string) => Promise<void>;
  updateTodo: (id: string, updates: Partial<Todo>) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
};

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const useTodos = () => {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodos must be used within TodoProvider');
  return ctx;
};

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const res = await api.get<Todo[]>('/Todos');
      setTodos(res.data);
      setError(null);
    } catch (err: any) {
      setError(err?.message || 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (title: string) => {
    try {
      const res = await api.post<Todo>('/Todos', { title });
      setTodos(prev => [...prev, res.data]);
    } catch (err: any) {
      setError(err?.message || 'Failed to add todo');
    }
  };

  const updateTodo = async (id: string, updates: Partial<Todo>) => {
    try {
      const res = await api.put<Todo>(`/Todos/${id}`, updates);
      setTodos(prev => prev.map(t => (t.id === id ? res.data : t)));
    } catch (err: any) {
      setError(err?.message || 'Failed to update todo');
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      await api.delete(`/Todos/${id}`);
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch (err: any) {
      setError(err?.message || 'Failed to delete todo');
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <TodoContext.Provider value={{ todos, loading, error, fetchTodos, addTodo, updateTodo, deleteTodo }}>
      {children}
    </TodoContext.Provider>
  );
};
