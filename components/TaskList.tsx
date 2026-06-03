'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

type Task = { id: string; title: string; completed: boolean; created_at: string };

export function TaskList({ initialTasks }: { initialTasks: Task[] }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [title, setTitle] = useState('');
  const supabase = createClient();

  async function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const { data } = await supabase.from('tasks').insert({ title }).select().single();
    if (data) { setTasks([data, ...tasks]); setTitle(''); }
  }

  async function toggleTask(id: string, completed: boolean) {
    await supabase.from('tasks').update({ completed: !completed }).eq('id', id);
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !completed } : t));
  }

  async function deleteTask(id: string) {
    await supabase.from('tasks').delete().eq('id', id);
    setTasks(tasks.filter(t => t.id !== id));
  }

  return (
    <div className="space-y-4">
      <form onSubmit={addTask} className="flex gap-2">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Add a task..."
          className="flex-1 border rounded px-3 py-2 text-sm"
        />
        <button type="submit" className="bg-black text-white px-4 py-2 rounded text-sm">Add</button>
      </form>
      <ul className="divide-y">
        {tasks.map(task => (
          <li key={task.id} className="flex items-center justify-between py-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id, task.completed)} />
              <span className={task.completed ? 'line-through text-gray-400' : ''}>{task.title}</span>
            </label>
            <button onClick={() => deleteTask(task.id)} className="text-red-400 text-sm hover:text-red-600">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
