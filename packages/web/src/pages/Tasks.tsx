/**
 * Tasks · Craft-style
 * Inbox / Today / Upcoming / All, date grouping, checkboxes, Assistant.
 */
import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import ModuleNavBar from '@/components/ModuleNavBar';
import { tasksApi, type Task } from '@/services/api';
import { cn } from '@/lib/utils';

type Filter = 'inbox' | 'today' | 'upcoming' | 'all';

function groupTasksByDate(tasks: Task[]): Map<string | 'inbox', Task[]> {
  const map = new Map<string | 'inbox', Task[]>();
  for (const t of tasks) {
    const key = t.dueDate ?? 'inbox';
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(t);
  }
  const today = new Date().toISOString().split('T')[0];
  const sorted = new Map<string | 'inbox', Task[]>();
  if (map.has('inbox')) sorted.set('inbox', map.get('inbox')!);
  const dates = [...map.keys()].filter((k) => k !== 'inbox') as string[];
  dates.sort();
  for (const d of dates) sorted.set(d, map.get(d)!);
  return sorted;
}

function formatDateHeader(date: string) {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
}

function formatDateTag(date: string) {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function Tasks() {
  const [filter, setFilter] = useState<Filter>('today');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [newTitle, setNewTitle] = useState('');
  const [adding, setAdding] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await tasksApi.getList({
      filter,
      includeCompleted: false,
      limit: 200,
    });
    setLoading(false);
    if (res.success && res.data) setTasks(res.data as Task[]);
    else setTasks([]);
  }, [filter]);

  useEffect(() => {
    load();
  }, [load]);

  const toggleComplete = async (t: Task) => {
    const res = await tasksApi.update(t.id, { completed: !t.completed });
    if (res.success) load();
  };

  const addTask = async () => {
    const title = newTitle.trim();
    if (!title) return;
    setAdding(true);
    const due = filter === 'today' ? new Date().toISOString().split('T')[0] : filter === 'upcoming' ? undefined : null;
    const res = await tasksApi.create({
      title,
      dueDate: filter === 'inbox' ? null : due ?? null,
      completed: false,
    });
    setAdding(false);
    setNewTitle('');
    if (res.success) load();
  };

  const deleteTask = async (id: string) => {
    const res = await tasksApi.delete(id);
    if (res.success) load();
  };

  const toggleGroup = (key: string) => {
    setExpanded((s) => {
      const n = new Set(s);
      if (n.has(key)) n.delete(key);
      else n.add(key);
      return n;
    });
  };

  const isGroupOpen = (key: string) => !expanded.has(key);

  const groups = groupTasksByDate(tasks);
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-[#111113] text-white">
      <ModuleNavBar />
      <div className="flex-1 flex flex-col min-h-0">
        <header className="flex-shrink-0 h-14 flex items-center justify-between px-6 gap-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setAdding(true)}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              title="Add task"
            >
              <span className="text-white text-lg leading-none">+</span>
            </button>
            <h1 className="text-lg font-semibold">Tasks</h1>
          </div>
          <div className="flex items-center gap-2">
            {(['inbox', 'today', 'upcoming', 'all'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors',
                  filter === f ? 'bg-white/15 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
                )}
              >
                {f}
              </button>
            ))}
            <div className="w-px h-5 bg-white/20 mx-1" />
            <button className="p-2 rounded-lg hover:bg-white/10 text-white/60 hover:text-white" title="More">
              <span className="material-symbols-outlined text-lg">more_horiz</span>
            </button>
            <button className="p-2 rounded-lg hover:bg-white/10 text-white/60 hover:text-white" title="Search">
              <span className="material-symbols-outlined text-lg">search</span>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto min-h-0">
          <div className="max-w-2xl mx-auto py-6 px-6">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              </div>
            ) : groups.size === 0 ? (
              <div className="text-center py-20 text-white/50 text-sm">
                No tasks yet. Use <span className="text-white/70 font-medium">+</span> to add one.
              </div>
            ) : (
              <div className="space-y-0">
                {[...groups.entries()].map(([key, list]) => {
                  const isOpen = isGroupOpen(key);
                  const label = key === 'inbox' ? 'Inbox' : formatDateHeader(key);
                  const isToday = key === today;
                  return (
                    <div key={key} className="border-b border-white/10">
                      <div className="flex items-center gap-2 py-3 group">
                        <button
                          onClick={() => toggleGroup(key)}
                          className="p-0.5 rounded hover:bg-white/10 text-white/50 hover:text-white"
                          aria-label={isOpen ? 'Collapse' : 'Expand'}
                        >
                          <span
                            className={cn(
                              'material-symbols-outlined text-lg transition-transform',
                              !isOpen && '-rotate-90'
                            )}
                          >
                            expand_more
                          </span>
                        </button>
                        <div className="w-4 h-4 rounded border border-white/30 flex-shrink-0" />
                        <span className="font-semibold text-[15px] flex-1">{label}</span>
                        {isToday && (
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400/90 bg-amber-400/10 px-2 py-0.5 rounded">
                            Today
                          </span>
                        )}
                        <button className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-white/10 text-white/50">
                          <span className="material-symbols-outlined text-lg">more_horiz</span>
                        </button>
                      </div>
                      {isOpen && (
                        <div className="pl-8 pb-4 space-y-1">
                          {list.map((t) => (
                            <div
                              key={t.id}
                              className="flex items-start gap-3 py-2 group/task rounded-lg hover:bg-white/5"
                            >
                              <button
                                onClick={() => toggleComplete(t)}
                                className="w-4 h-4 mt-0.5 rounded border border-white/30 flex-shrink-0 hover:border-white/60 hover:bg-white/10 flex items-center justify-center"
                                aria-label="Complete"
                              >
                                {t.completed && <span className="material-symbols-outlined text-sm text-emerald-400">check</span>}
                              </button>
                              <div className="flex-1 min-w-0 flex flex-wrap items-baseline gap-2">
                                {t.dueDate && (
                                  <span className="text-xs font-medium px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300/90">
                                    {formatDateTag(t.dueDate)}
                                  </span>
                                )}
                                <span className="text-white/90">{t.title || 'Untitled'}</span>
                              </div>
                              <button
                                onClick={() => deleteTask(t.id)}
                                className="opacity-0 group-hover/task:opacity-100 p-1 rounded hover:bg-white/10 text-white/40 hover:text-white ml-auto"
                                title="Delete"
                              >
                                <span className="material-symbols-outlined text-lg">close</span>
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </main>

        {adding && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setAdding(false)}>
            <div
              className="bg-[#1c1c1e] rounded-xl shadow-xl w-full max-w-md mx-4 p-4 flex gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') addTask();
                  if (e.key === 'Escape') setAdding(false);
                }}
                placeholder="New task…"
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-white/30"
                autoFocus
              />
              <button
                onClick={addTask}
                disabled={!newTitle.trim()}
                className="px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium"
              >
                Add
              </button>
              <button
                onClick={() => setAdding(false)}
                className="px-4 py-2 rounded-lg hover:bg-white/10 text-white/60 text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <Link
          to="/ai"
          className="fixed bottom-6 right-6 flex items-center gap-2 px-4 py-2 rounded-full bg-[#1c1c1e] border border-white/10 hover:bg-white/10 transition-colors text-sm font-medium shadow-lg"
        >
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-amber-500" />
          Assistant
        </Link>
      </div>
    </div>
  );
}
