import { ReactNode, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  Home,
  FileText,
  Network,
  BookOpen,
  Sparkles,
  Menu,
  X,
  Calendar,
} from 'lucide-react';
import { Button } from './ui/button';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isLogseq = location.pathname === '/logseq';
  const isLibrary = location.pathname === '/library';
  const isDailyReview = location.pathname === '/daily-review';
  const isBoard = location.pathname.startsWith('/board/');
  const isJournals = location.pathname.startsWith('/journals');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // 这些页面使用全屏布局，不需要主Layout
  if (isLogseq || isLibrary || isDailyReview || isBoard || isJournals) {
    return <>{children}</>;
  }

  // 核心功能导航 - 始终显示
  const coreNavItems = [
    { path: '/', label: '首页', icon: Home, shortcut: '⌘H' },
    { path: '/library', label: 'Library', icon: BookOpen, shortcut: '⌘L' },
    { path: '/journals', label: 'Journals', icon: Calendar, shortcut: '⌘J' },
    { path: '/daily-review', label: 'Daily Review', icon: Calendar, shortcut: '⌘D' },
    { path: '/logseq', label: 'Logseq', icon: FileText, shortcut: '⌘K' },
    { path: '/graph', label: '图谱', icon: Network, shortcut: '⌘G' },
    { path: '/ai', label: 'AI', icon: Sparkles, shortcut: '⌘A' },
  ];

  // 次要功能 - 可折叠
  const secondaryNavItems = [
    { path: '/editor', label: '编辑器', icon: FileText },
    { path: '/readwise', label: 'Readwise', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          {/* 主导航栏 */}
          <div className="flex items-center justify-between h-14">
            <Link
              to="/"
              className="flex items-center gap-2 text-xl font-bold hover:opacity-80 transition-opacity"
            >
              NoteMind
            </Link>

            {/* 桌面端核心导航 */}
            <nav className="hidden md:flex items-center gap-1">
              {coreNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      'flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-all',
                      isActive
                        ? 'bg-primary text-primary-foreground font-medium shadow-sm'
                        : 'hover:bg-accent/50 text-muted-foreground hover:text-foreground'
                    )}
                    title={item.shortcut}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                    {item.shortcut && (
                      <span className="hidden lg:inline text-xs opacity-60 ml-1">
                        {item.shortcut}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* 移动端菜单按钮 */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>

          {/* 移动端菜单 */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t py-2">
              <nav className="flex flex-col gap-1 px-2">
                {[...coreNavItems, ...secondaryNavItems].map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors',
                        isActive
                          ? 'bg-primary text-primary-foreground font-medium'
                          : 'hover:bg-accent/50 text-muted-foreground'
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          )}
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
