import { useState } from 'react';
import { Page } from '@notemind/shared';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface LogseqSidebarProps {
  pages: Page[];
  selectedPageId?: string;
  onSelectPage: (pageId: string) => void;
  onCreatePage: () => void;
}

export default function LogseqSidebar({
  pages,
  selectedPageId,
  onSelectPage,
  onCreatePage,
}: LogseqSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPages = pages.filter((page) =>
    page.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const favorites = pages.filter((p) => p.metadata?.favorite);
  const recent = pages.slice(0, 5);

  return (
    <aside className="w-64 flex-shrink-0 border-r border-slate-200 dark:border-[#29382e] bg-white dark:bg-[#111813] flex flex-col h-full">
      {/* Logo和标题 - stitchUIUX设计 */}
      <div className="p-4 flex items-center gap-3">
        <div className="bg-primary rounded-lg p-1 text-background-dark">
          <span className="material-symbols-outlined text-xl block">mindfulness</span>
        </div>
        <div>
          <h1 className="text-sm font-bold leading-tight">NoteMind</h1>
          <p className="text-[10px] text-slate-500 dark:text-[#9db8a6] uppercase tracking-wider font-semibold">
            Knowledge Base
          </p>
        </div>
      </div>

      {/* 导航菜单 */}
      <nav className="flex-1 overflow-y-auto px-2 space-y-6 py-4">
        {/* 主要导航 */}
        <div className="space-y-1">
          <NavItem
            icon="calendar_today"
            label="Journals"
            isActive={true}
            onClick={() => {}}
          />
          <NavItem
            icon="style"
            label="Flashcards"
            isActive={false}
            onClick={() => {}}
          />
          <NavItem
            icon="account_tree"
            label="Graph View"
            isActive={false}
            onClick={() => {}}
          />
        </div>

        {/* 收藏 */}
        {favorites.length > 0 && (
          <div>
            <p className="px-3 text-[11px] font-bold text-slate-400 dark:text-[#9db8a6] uppercase tracking-widest mb-2">
              Favorites
            </p>
            <div className="space-y-1">
              {favorites.map((page) => (
                <SidebarPageItem
                  key={page.id}
                  page={page}
                  isSelected={selectedPageId === page.id}
                  onClick={() => onSelectPage(page.id)}
                  icon="tag"
                  iconColor="text-primary/60"
                />
              ))}
            </div>
          </div>
        )}

        {/* 最近 */}
        {recent.length > 0 && (
          <div>
            <p className="px-3 text-[11px] font-bold text-slate-400 dark:text-[#9db8a6] uppercase tracking-widest mb-2">
              Recent
            </p>
            <div className="space-y-1">
              {recent.map((page) => (
                <SidebarPageItem
                  key={page.id}
                  page={page}
                  isSelected={selectedPageId === page.id}
                  onClick={() => onSelectPage(page.id)}
                  icon="description"
                  iconColor="opacity-50"
                />
              ))}
            </div>
          </div>
        )}

        {/* 所有页面 */}
        {filteredPages.length > 0 && (
          <div className="space-y-1">
            {filteredPages.map((page) => (
              <SidebarPageItem
                key={page.id}
                page={page}
                isSelected={selectedPageId === page.id}
                onClick={() => onSelectPage(page.id)}
              />
            ))}
          </div>
        )}
      </nav>

      {/* 底部按钮和用户信息 */}
      <div className="p-4 border-t border-slate-200 dark:border-[#29382e] space-y-4">
        <Button
          onClick={onCreatePage}
          className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-primary text-background-dark text-sm font-bold rounded-lg hover:opacity-90 transition-opacity"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          New Page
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

interface NavItemProps {
  icon: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

function NavItem({ icon, label, isActive, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
        isActive
          ? 'bg-primary/10 text-primary cursor-pointer'
          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer'
      )}
    >
      <span className="material-symbols-outlined text-xl">{icon}</span>
      <p>{label}</p>
    </button>
  );
}

interface SidebarPageItemProps {
  page: Page;
  isSelected: boolean;
  onClick: () => void;
  icon?: string;
  iconColor?: string;
}

function SidebarPageItem({
  page,
  isSelected,
  onClick,
  icon = 'description',
  iconColor = 'opacity-50',
}: SidebarPageItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-sm text-left transition-colors',
        isSelected
          ? 'bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white'
          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
      )}
    >
      <span className={cn('material-symbols-outlined text-lg', iconColor)}>
        {icon}
      </span>
      <p className="truncate flex-1">{page.title}</p>
    </button>
  );
}
