import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface LogseqHeaderProps {
  breadcrumbs?: Array<{ label: string; href?: string }>;
  onSearch?: (query: string) => void;
}

export default function LogseqHeader({
  breadcrumbs = [],
  onSearch,
}: LogseqHeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch?.(query);
  };

  return (
    <header className="h-14 border-b border-slate-200 dark:border-[#29382e] flex items-center justify-between px-6 bg-white/80 dark:bg-[#0a0c0a]/80 backdrop-blur-md z-10">
      {/* 面包屑导航 - stitchUIUX设计 */}
      <div className="flex items-center gap-4 flex-1">
        <Link 
          to="/" 
          className="flex items-center gap-2 hover:opacity-80 transition-opacity mr-2"
          title="返回首页"
        >
          <div className="size-6 bg-primary rounded flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-xs">edit_note</span>
          </div>
          <span className="text-sm font-bold font-display text-slate-900 dark:text-white">NoteMind</span>
        </Link>
        <div className="flex items-center gap-1 text-slate-400 dark:text-[#9db8a6] text-sm font-medium">
          {breadcrumbs.map((crumb, index) => (
            <span key={index} className="flex items-center gap-1">
              {crumb.href ? (
                <a
                  href={crumb.href}
                  className="hover:text-primary transition-colors"
                >
                  {crumb.label}
                </a>
              ) : (
                <span className="text-slate-900 dark:text-white">
                  {crumb.label}
                </span>
              )}
              {index < breadcrumbs.length - 1 && (
                <span className="text-xs">/</span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* 搜索框 - stitchUIUX设计 */}
      <div className="flex items-center gap-3 flex-1 justify-center">
        <div className="relative w-full max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
            search
          </span>
          <Input
            type="text"
            placeholder="Search or create... (⌘K)"
            value={searchQuery}
            onChange={handleSearch}
            className="w-full h-9 bg-slate-100 dark:bg-[#111813] border-none rounded-lg pl-10 pr-4 text-sm focus:ring-1 focus:ring-primary placeholder-slate-500"
          />
        </div>
      </div>

      {/* 操作按钮 - stitchUIUX设计 */}
      <div className="flex items-center gap-2 flex-1 justify-end">
        <Button
          variant="ghost"
          size="icon"
          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#111813] text-slate-500 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">notifications</span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#111813] text-slate-500 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">history</span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#111813] text-slate-500 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">more_vert</span>
        </Button>
      </div>
    </header>
  );
}
