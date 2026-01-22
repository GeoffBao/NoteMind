import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  FileText,
  Network,
  Sparkles,
  BookOpen,
  Calendar,
  StickyNote,
  Zap,
  Image as ImageIcon,
  Database,
  Settings,
  Plus,
  Search,
  MoreVertical,
  Sparkles as SparklesIcon,
  Edit,
  Star,
  Archive,
  Trash2,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface NoteThumbnail {
  id: string;
  type: 'image' | 'text' | 'link';
  content: string; // URL for image, text for text/link
  title?: string;
}

interface Board {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor?: string; // 图标颜色，YouMind风格
  href: string;
  status: 'ready' | 'incubating' | 'planned';
  badge?: string;
  timeAgo?: string;
  notes: NoteThumbnail[]; // 保存的notes，用于显示缩略图
}

interface RecentBoard {
  id: string;
  title: string;
  timeAgo: string;
  href: string;
  notes?: NoteThumbnail[];
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'active' | 'archived'>('active');
  const [recentBoards, setRecentBoards] = useState<RecentBoard[]>([]);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // 用户创建的知识领域Boards（SN(A)CK系统）- YouMind风格
  const boards: Board[] = [
    {
      id: 'programming',
      title: 'Programming',
      icon: FileText,
      iconColor: 'text-orange-500',
      href: '/board/programming',
      status: 'ready',
      badge: '已上线',
      timeAgo: '2 hours ago',
      notes: [
        { id: '1', type: 'text', content: 'Skill Allocation Workflow', title: 'Article' },
        { id: '2', type: 'text', content: 'The future of work when...', title: 'Article' },
        { id: '3', type: 'text', content: 'AI-friendly 软件发展趋势', title: 'Note' },
      ],
    },
    {
      id: 'ai-creation',
      title: 'AI & Creation',
      icon: Sparkles,
      iconColor: 'text-purple-500',
      href: '/board/ai-creation',
      status: 'ready',
      badge: '已上线',
      timeAgo: '1 day ago',
      notes: [
        { id: '1', type: 'text', content: 'Skills: 我的AI进化写作术', title: 'Note' },
        { id: '2', type: 'text', content: 'How AI is Changing the Way', title: 'Article' },
        { id: '3', type: 'text', content: 'democratization AI: Making...', title: 'Article' },
      ],
    },
    {
      id: 'product-management',
      title: 'Product Management',
      icon: StickyNote,
      iconColor: 'text-blue-500',
      href: '/board/product-management',
      status: 'ready',
      badge: '已上线',
      timeAgo: '3 days ago',
      notes: [
        { id: '1', type: 'text', content: 'User Research Methods', title: 'Note' },
        { id: '2', type: 'text', content: 'Product Strategy Framework', title: 'Concept' },
      ],
    },
    {
      id: 'system-pkm',
      title: 'System (PKM)',
      icon: Network,
      iconColor: 'text-green-500',
      href: '/board/system-pkm',
      status: 'ready',
      badge: '已上线',
      timeAgo: '5 hours ago',
      notes: [
        { id: '1', type: 'text', content: 'PKM Workflow Design', title: 'Note' },
        { id: '2', type: 'text', content: 'Knowledge Graph Patterns', title: 'Concept' },
      ],
    },
    {
      id: 'travel-trip',
      title: 'Travel trip',
      icon: Calendar,
      iconColor: 'text-yellow-500',
      href: '/board/travel-trip',
      status: 'ready',
      badge: '已上线',
      timeAgo: '1 week ago',
      notes: [
        { id: '1', type: 'image', content: 'travel-plan.jpg', title: 'Travel Plan' },
      ],
    },
    {
      id: 'artificial-intelligence',
      title: 'Artificial Intelligence',
      icon: SparklesIcon,
      iconColor: 'text-pink-500',
      href: '/board/artificial-intelligence',
      status: 'ready',
      badge: '已上线',
      timeAgo: '2 days ago',
      notes: [
        { id: '1', type: 'text', content: 'AGI: 限制还是发展?', title: 'Article' },
        { id: '2', type: 'text', content: '法和fra都得强', title: 'Note' },
      ],
    },
    {
      id: 'embodied-ai',
      title: 'Embodied AI',
      icon: Zap,
      iconColor: 'text-indigo-500',
      href: '/board/embodied-ai',
      status: 'incubating',
      badge: '孵化中',
      timeAgo: '3 days ago',
      notes: [
        { id: '1', type: 'text', content: '2025年人形机器人', title: 'Article' },
      ],
    },
    {
      id: 'chaos',
      title: 'Chaos',
      icon: Database,
      iconColor: 'text-gray-500',
      href: '/board/chaos',
      status: 'incubating',
      badge: '孵化中',
      timeAgo: '4 days ago',
      notes: [
        { id: '1', type: 'link', content: 'https://t.co/FGLY', title: 'Link' },
      ],
    },
    {
      id: 'ai-product',
      title: 'AI Product',
      icon: BookOpen,
      iconColor: 'text-cyan-500',
      href: '/board/ai-product',
      status: 'incubating',
      badge: '孵化中',
      timeAgo: '1 week ago',
      notes: [
        { id: '1', type: 'image', content: 'airpods-max.jpg', title: 'AirPods Max' },
      ],
    },
  ];

  // 移除分类功能

  useEffect(() => {
    // 模拟最近活动数据 - 带note缩略图
    const recents: RecentBoard[] = [
      {
        id: '1',
        title: 'Tuesday, Oct 24th, 2023',
        timeAgo: '2 hours ago',
        href: '/logseq?page=oct-24-2023',
        notes: [
          { id: '1', type: 'text', content: 'Review morning standup...', title: 'Block' },
          { id: '2', type: 'text', content: 'Project Alpha notes...', title: 'Block' },
        ],
      },
      {
        id: '2',
        title: 'The Psychology of Money',
        timeAgo: '5 hours ago',
        href: '/library',
        notes: [
          { id: '1', type: 'text', content: 'Wealth is what you don\'t see...', title: 'Highlight' },
          { id: '2', type: 'text', content: 'Building wealth has little...', title: 'Highlight' },
        ],
      },
      {
        id: '3',
        title: 'AI Agents in Daily Productivity',
        timeAgo: 'Yesterday',
        href: '/library',
        notes: [
          { id: '1', type: 'link', content: 'https://example.com/ai-agents', title: 'Article' },
        ],
      },
    ];
    setRecentBoards(recents);
  }, []);


  const filteredBoards = boards;

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-gray-900 dark:text-white transition-colors duration-200">
      <div className="flex h-screen">
        {/* 左侧边栏 - Library风格 */}
        <aside className="w-64 border-r border-secondary-dark/30 bg-background-light dark:bg-background-dark flex flex-col">
          {/* Logo和顶部操作 */}
          <div className="p-4 border-b border-secondary-dark/30">
            <div className="flex items-center gap-2 mb-4">
              <div className="size-6 bg-primary rounded flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-sm">edit_note</span>
              </div>
              <h1 className="text-xl font-bold font-display tracking-tight">NoteMind</h1>
            </div>
            
            {/* 主要操作按钮 */}
            <Button 
              className="w-full bg-primary text-white hover:opacity-90 rounded-lg h-10 font-bold text-sm mb-3 transition-all shadow-lg shadow-primary/20"
              onClick={() => {
                // TODO: 打开创建Board对话框
                console.log('Create new board');
              }}
            >
              <span className="material-symbols-outlined text-sm mr-2">add_circle</span>
              New board
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full border-secondary-dark/30 bg-secondary-dark/10 dark:bg-secondary-dark hover:bg-secondary-dark/20 dark:hover:bg-secondary-dark/80 rounded-lg h-10 font-medium mb-4 text-gray-700 dark:text-white"
            >
              <Search className="h-4 w-4 mr-2" />
              Q Search
            </Button>
            
            <div className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-white mb-2">
              <span className="material-symbols-outlined text-gray-600 dark:text-white">dashboard</span>
              Boards
            </div>
          </div>

          {/* Recents */}
          <div className="flex-1 overflow-y-auto px-3 py-2">
            {recentBoards.length > 0 && (
              <div>
                <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2 px-2">
                  Recents
                </div>
                <div className="space-y-1">
                  {recentBoards.map((board) => (
                    <Link
                      key={board.id}
                      to={board.href}
                      className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                        <span className="truncate">{board.title}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 底部用户信息 */}
          <div className="p-4 border-t border-secondary-dark/30">
            <div className="bg-secondary-dark/10 dark:bg-secondary-dark rounded-lg p-3 mb-3">
              <div className="text-xs font-medium text-gray-700 dark:text-white mb-1">Free plan</div>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full bg-white dark:bg-secondary-dark border-secondary-dark/30 hover:bg-secondary-dark/20 dark:hover:bg-secondary-dark/80 text-xs h-8 text-gray-700 dark:text-white"
              >
                Upgrade your plan
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary-dark flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-slate-300" />
                </div>
                <div className="flex flex-col">
                  <p className="text-xs font-bold text-gray-900 dark:text-white">User</p>
                  <p className="text-[10px] text-accent-dark uppercase tracking-wider">Free Plan</p>
                </div>
              </div>
              <Settings className="h-4 w-4 text-accent-dark" />
            </div>
          </div>
        </aside>

        {/* 主内容区 - Library风格 */}
        <main className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark">
          <div className="max-w-7xl mx-auto px-8 py-8">
            {/* 顶部标题和操作 */}
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold font-display text-gray-900 dark:text-white">Boards</h1>
              <div className="flex items-center gap-3">
                <Button 
                  className="btn-youmind h-10 px-4 text-sm font-medium"
                  onClick={() => {
                    // TODO: 打开创建Board对话框
                    console.log('Create new board');
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  New board
                </Button>
                <Button 
                  className="btn-youmind-outline h-10 px-4 text-sm font-medium"
                >
                  <SparklesIcon className="h-4 w-4 mr-2" />
                  Create with AI
                </Button>
              </div>
            </div>

            {/* Recents横向滚动 - YouMind风格，显示note缩略图 */}
            {recentBoards.length > 0 && (
              <div className="mb-8">
                <div className="text-sm font-medium text-accent-dark mb-3">Recents</div>
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  {recentBoards.map((board) => (
                    <Link
                      key={board.id}
                      to={board.href}
                      className="flex-shrink-0 w-48 rounded-xl border border-gray-200 bg-white hover:shadow-md transition-all duration-200 overflow-hidden group card-hover"
                    >
                      {/* Note缩略图预览区域 */}
                      {board.notes && board.notes.length > 0 ? (
                        <div className="h-24 bg-gradient-to-br from-secondary-dark/10 to-secondary-dark/5 dark:from-secondary-dark/50 dark:to-secondary-dark/30 p-2 flex gap-1">
                          {board.notes.slice(0, 3).map((note) => (
                            <div
                              key={note.id}
                              className={cn(
                                'flex-1 rounded border border-secondary-dark/20 overflow-hidden',
                                note.type === 'image'
                                  ? 'bg-gradient-to-br from-gray-100 to-gray-50'
                                  : 'bg-white dark:bg-secondary-dark/50 p-1'
                              )}
                            >
                              {note.type === 'image' ? (
                                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                  <ImageIcon className="h-3 w-3 text-primary/60" />
                                </div>
                              ) : (
                                <div className="text-[7px] text-gray-600 dark:text-gray-300 line-clamp-3 leading-tight">
                                  {note.content.substring(0, 40)}
                                  {note.content.length > 40 && '...'}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="h-24 bg-gradient-to-br from-secondary-dark/10 to-secondary-dark/5 dark:from-secondary-dark/50 dark:to-secondary-dark/30" />
                      )}
                      <div className="p-3">
                        <div className="text-sm font-medium text-gray-900 mb-1 truncate transition-colors">
                          {board.title}
                        </div>
                        <div className="text-xs text-gray-500">{board.timeAgo}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Tabs */}
            <div className="flex items-center gap-2 mb-6 border-b border-secondary-dark/30">
              <button
                onClick={() => setActiveTab('active')}
                className={cn(
                  'px-3 py-2 text-xs font-medium transition-all duration-200 relative rounded-t-lg',
                  activeTab === 'active'
                    ? 'text-primary bg-primary/10 dark:bg-secondary-dark'
                    : 'text-accent-dark hover:text-gray-700 dark:hover:text-white'
                )}
              >
                Active
                {activeTab === 'active' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('archived')}
                className={cn(
                  'px-3 py-2 text-xs font-medium transition-all duration-200 relative rounded-t-lg',
                  activeTab === 'archived'
                    ? 'text-primary bg-primary/10 dark:bg-secondary-dark'
                    : 'text-accent-dark hover:text-gray-700 dark:hover:text-white'
                )}
              >
                Archived
                {activeTab === 'archived' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
            </div>

            {/* Boards网格 - YouMind风格 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBoards.map((board) => {
                const Icon = board.icon;
                return (
                  <div
                    key={board.id}
                    className="group relative bg-white rounded-xl border border-gray-200 hover:shadow-md transition-all duration-200 overflow-hidden card-hover"
                  >
                    {/* 卡片内容 - YouMind风格布局 */}
                    <Link to={board.href} className="block">
                      {/* 顶部：图标和菜单 */}
                      <div className="p-4 pb-3">
                        <div className="flex items-start justify-between mb-3">
                          {/* 图标 - YouMind风格，彩色图标 */}
                          <div className={cn(
                            'p-2 rounded-lg',
                            board.iconColor || 'text-primary'
                          )}>
                            <Icon className={cn(
                              'h-6 w-6',
                              board.iconColor || 'text-primary'
                            )} />
                          </div>
                          
                          {/* 右上角：菜单按钮（hover显示） */}
                          <div className="flex items-center gap-2">
                          </div>
                        </div>

                        {/* 标题 */}
                        <h3 className="text-base font-semibold text-gray-900 mb-2 transition-colors">
                          {board.title}
                        </h3>

                        {/* 时间戳 */}
                        {board.timeAgo && (
                          <div className="text-xs text-gray-500 mb-3">
                            {board.timeAgo}
                          </div>
                        )}
                      </div>

                      {/* 底部：Note缩略图预览区域 - YouMind风格 */}
                      {board.notes && board.notes.length > 0 && (
                        <div className="px-4 pb-4">
                          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
                            {board.notes.slice(0, 3).map((note) => (
                              <div
                                key={note.id}
                                className={cn(
                                  'flex-shrink-0 rounded border border-secondary-dark/20 overflow-hidden',
                                  note.type === 'image'
                                    ? 'w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-50 dark:from-secondary-dark/50 dark:to-secondary-dark/30'
                                    : 'w-20 h-16 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-secondary-dark/30 dark:to-secondary-dark/50 p-1.5'
                                )}
                                title={note.title}
                              >
                                {note.type === 'image' ? (
                                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                    <ImageIcon className="h-4 w-4 text-primary/60" />
                                  </div>
                                ) : note.type === 'link' ? (
                                  <div className="w-full h-full flex flex-col justify-between">
                                    <div className="text-[8px] text-accent-dark truncate">
                                      {note.content.replace(/^https?:\/\//, '').substring(0, 15)}...
                                    </div>
                                    <div className="text-[6px] text-accent-dark/60 truncate">
                                      {note.title}
                                    </div>
                                  </div>
                                ) : (
                                  <div className="w-full h-full flex flex-col justify-between">
                                    <div className="text-[9px] text-gray-700 dark:text-gray-300 line-clamp-2 leading-tight">
                                      {note.content.substring(0, 30)}
                                      {note.content.length > 30 && '...'}
                                    </div>
                                    {note.title && (
                                      <div className="text-[6px] text-accent-dark/60 mt-0.5 truncate">
                                        {note.title}
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}
                            {board.notes.length > 3 && (
                              <div className="flex-shrink-0 w-16 h-16 rounded border border-secondary-dark/20 bg-secondary-dark/5 dark:bg-secondary-dark/30 flex items-center justify-center">
                                <span className="text-xs text-accent-dark">+{board.notes.length - 3}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </Link>

                    {/* 右上角菜单按钮 - YouMind风格 */}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <DropdownMenu open={openMenuId === board.id} onOpenChange={(open) => setOpenMenuId(open ? board.id : null)}>
                        <DropdownMenuTrigger asChild>
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                            }}
                            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-secondary-dark/50 transition-colors"
                          >
                            <MoreVertical className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                          <DropdownMenuItem onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit...
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <Star className="h-4 w-4 mr-2" />
                            Favorite
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <Archive className="h-4 w-4 mr-2" />
                            Archive
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                            className="text-red-600 focus:text-red-600"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
