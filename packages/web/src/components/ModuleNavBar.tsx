import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  Home,
  FileText,
  Network,
  Inbox as InboxIcon,
  Sparkles,
  Calendar,
  ListTodo,
  GitBranch,
} from 'lucide-react';

const CORE_NAV_ITEMS = [
  { path: '/', label: 'Home', icon: Home, match: (p: string) => p === '/' },
  { path: '/inbox', label: 'Inbox', icon: InboxIcon, match: (p: string) => p === '/inbox' },
  { path: '/tasks', label: 'Tasks', icon: ListTodo, match: (p: string) => p === '/tasks' || p.startsWith('/tasks/') },
  { path: '/recall', label: 'Recall', icon: Calendar, match: (p: string) => p === '/recall' },
  { path: '/journal', label: 'Journal', icon: FileText, match: (p: string) => p === '/journal' || p.startsWith('/journal/') },
  { path: '/whiteboard', label: 'Whiteboard', icon: Network, match: (p: string) => p === '/whiteboard' },
  { path: '/graph', label: 'Graph', icon: GitBranch, match: (p: string) => p === '/graph' },
  { path: '/ai', label: 'AI', icon: Sparkles, match: (p: string) => p === '/ai' },
] as const;

interface ModuleNavBarProps {
  className?: string;
}

export default function ModuleNavBar({ className }: ModuleNavBarProps) {
  const location = useLocation();
  const path = location.pathname;

  return (
    <header className={cn('h-14 flex-shrink-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur supports-[backdrop-filter]:bg-background-light/60 dark:supports-[backdrop-filter]:bg-background-dark/60 border-b border-secondary-dark/10', className)}>
      <div className="flex items-center justify-between h-full px-6">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold hover:opacity-80 transition-opacity"
        >
          NoteMind
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {CORE_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = item.match(path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-all',
                  isActive
                    ? 'bg-primary text-white font-medium shadow-sm'
                    : 'hover:bg-gray-100 dark:hover:bg-secondary-dark/50 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
