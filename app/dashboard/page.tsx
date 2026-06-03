import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { TaskList } from '@/components/TaskList';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  return (
    <main className="max-w-2xl mx-auto py-12 px-4">
      <h1 className="text-2xl font-bold mb-8">My Tasks</h1>
      <TaskList initialTasks={tasks ?? []} />
    </main>
  );
}
