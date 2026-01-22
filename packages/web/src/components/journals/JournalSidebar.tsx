import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { journalsApi } from '@/services/api';

interface JournalSidebarProps {
  selectedDate?: string; // YYYY-MM-DD
  onSelectDate: (date: string) => void;
}

export default function JournalSidebar({
  selectedDate,
  onSelectDate,
}: JournalSidebarProps) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [recentDates, setRecentDates] = useState<string[]>([]);

  // 生成最近30天的日期列表
  useEffect(() => {
    const dates: string[] = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      dates.push(date.toISOString().split('T')[0]);
    }
    setRecentDates(dates);
  }, []);

  const handleToday = () => {
    const today = new Date().toISOString().split('T')[0];
    navigate(`/journals/daily/${today}`);
  };

  const formatDateDisplay = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    // 格式化日期用于比较
    const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const yesterdayOnly = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate());

    if (dateOnly.getTime() === todayOnly.getTime()) {
      return 'Today';
    } else if (dateOnly.getTime() === yesterdayOnly.getTime()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    }
  };

  const formatDateTitle = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <aside className="w-64 flex-shrink-0 border-r border-slate-200 dark:border-[#29382e] bg-white dark:bg-[#111813] flex flex-col h-full">
      {/* Logo和标题 - Logseq风格 */}
      <div className="p-4 flex items-center gap-3">
        <div className="bg-primary rounded-lg p-1 text-background-dark">
          <span className="material-symbols-outlined text-xl block">edit_note</span>
        </div>
        <div>
          <h1 className="text-sm font-bold leading-tight">NoteMind</h1>
          <p className="text-[10px] text-slate-500 dark:text-[#9db8a6] uppercase tracking-wider font-semibold">
            Journals
          </p>
        </div>
      </div>

      {/* 搜索框 */}
      <div className="px-3 pb-3">
        <div className="relative">
          <span className="material-symbols-outlined absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#9db8a6] text-sm">
            search
          </span>
          <Input
            className="w-full pl-8 pr-3 py-1.5 text-sm bg-slate-50 dark:bg-[#0a0c0a] border-slate-200 dark:border-[#29382e] rounded-lg focus:ring-1 focus:ring-primary/50"
            placeholder="Search journals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* 导航菜单 */}
      <nav className="flex-1 overflow-y-auto px-2 space-y-6 py-4">
        {/* Today按钮 */}
        <div className="space-y-1">
          <button
            onClick={handleToday}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
              selectedDate === new Date().toISOString().split('T')[0]
                ? 'bg-primary/10 text-primary cursor-pointer'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer'
            )}
          >
            <span className="material-symbols-outlined text-xl">calendar_today</span>
            <p>Today</p>
          </button>
        </div>

        {/* 最近日期列表 */}
        <div>
          <p className="px-3 text-[11px] font-bold text-slate-400 dark:text-[#9db8a6] uppercase tracking-widest mb-2">
            Recent
          </p>
          <div className="space-y-0.5">
            {recentDates
              .filter((date) => {
                if (searchQuery) {
                  return formatDateTitle(date).toLowerCase().includes(searchQuery.toLowerCase());
                }
                return true;
              })
              .map((date) => (
                <button
                  key={date}
                  onClick={() => navigate(`/journals/daily/${date}`)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-sm text-left transition-colors',
                    selectedDate === date
                      ? 'bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                  )}
                  title={formatDateTitle(date)}
                >
                  <span className="material-symbols-outlined text-lg opacity-50">calendar_month</span>
                  <p className="truncate flex-1">{formatDateDisplay(date)}</p>
                </button>
              ))}
          </div>
        </div>
      </nav>

      {/* 底部按钮 */}
      <div className="p-4 border-t border-slate-200 dark:border-[#29382e] space-y-4">
        <Button
          onClick={handleToday}
          className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-primary text-background-dark text-sm font-bold rounded-lg hover:opacity-90 transition-opacity"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          New Journal
        </Button>
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
          <span className="material-symbols-outlined cursor-pointer hover:text-primary">settings</span>
          <span className="material-symbols-outlined cursor-pointer hover:text-primary">help</span>
          <div className="w-6 h-6 rounded-full bg-slate-300 dark:bg-[#29382e] border border-[#29382e]" />
        </div>
      </div>
    </aside>
  );
}
