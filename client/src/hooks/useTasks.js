import { useState, useEffect, useCallback } from 'react';

const API = '/api/tasks';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function useTasks() {
  const [tasks, setTasks] = useState([]);

  const load = useCallback(async () => {
    try {
      const res = await fetch(API);
      setTasks(await res.json());
    } catch {
      setTasks([]);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const addTask = useCallback(async (text, priority) => {
    const task = { id: generateId(), text, priority, done: false, createdAt: Date.now() };
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task)
    });
    await load();
  }, [load]);

  const toggleTask = useCallback(async (id) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    await fetch(`${API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !task.done })
    });
    await load();
  }, [tasks, load]);

  const deleteTask = useCallback(async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    await load();
  }, [load]);

  const editTask = useCallback(async (id, text, priority) => {
    await fetch(`${API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, priority })
    });
    await load();
  }, [load]);

  const clearDone = useCallback(async () => {
    await Promise.all(tasks.filter(t => t.done).map(t => fetch(`${API}/${t.id}`, { method: 'DELETE' })));
    await load();
  }, [tasks, load]);

  return { tasks, addTask, toggleTask, deleteTask, editTask, clearDone };
}
