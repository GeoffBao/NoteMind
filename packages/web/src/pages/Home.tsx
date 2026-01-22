import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  FileText,
  Network,
  Sparkles,
  BookOpen,
  Calendar,
  StickyNote,
  Zap,
  Layout,
  Mic,
  Image as ImageIcon,
  Database,
  Settings,
  Clock,
  CheckCircle2,
  Plus,
  Search,
  MoreVertical,
  Sparkles as SparklesIcon,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface Board {
  id: string;
  title: string;
  description?: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  status: 'ready' | 'incubating' | 'planned';
  badge?: string;
  timeAgo?: string;
  preview?: string;
}

interface RecentBoard {
  id: string;
  title: string;
  timeAgo: string;
  href: string;
  preview?: string;
}

export default function Home() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'active' | 'archived'>('active');
  const [recentBoards, setRecentBoards] = useState<RecentBoard[]>([]);

  // 主要功能模块（Boards）
  const boards: Board[] = [
    {
      id: 'library',
      title: 'Library & Reader',
      description: '阅读管理、RSS订阅、文章阅读、高亮',
      icon: BookOpen,
      href: '/library',
      status: 'ready',
      badge: '已上线',
      timeAgo: '1 hour ago',
    },
    {
      id: 'daily-review',
      title: 'Daily Review',
      description: '间隔重复、高亮回顾、知识巩固',
      icon: Calendar,
      href: '/daily-review',
      status: 'ready',
      badge: '已上线',
      timeAgo: '2 days ago',
    },
    {
      id: 'logseq',
      title: 'Logseq 编辑器',
      description: '维基风格、双向链接、块引用、查询',
      icon: FileText,
      href: '/logseq',
      status: 'ready',
      badge: '已上线',
      timeAgo: '3 hours ago',
    },
    {
      id: 'graph',
      title: '知识图谱',
      description: '可视化知识网络、节点关系',
      icon: Network,
      href: '/graph',
      status: 'ready',
      badge: '已上线',
      timeAgo: '5 hours ago',
    },
    {
      id: 'editor',
      title: '双模式编辑器',
      description: '块编辑 + Markdown，流畅写作',
      icon: StickyNote,
      href: '/editor',
      status: 'ready',
      badge: '已上线',
      timeAgo: '1 day ago',
    },
    {
      id: 'ai',
      title: 'AI 助手',
      description: '智能总结、对话问答、内容创作',
      icon: Sparkles,
      href: '/ai',
      status: 'ready',
      badge: '已上线',
      timeAgo: '2 hours ago',
    },
    {
      id: 'whiteboard',
      title: '白板 (Heptabase)',
      description: '可视化白板、节点连接、思维导图',
      icon: Layout,
      href: '#',
      status: 'incubating',
      badge: '孵化中',
      timeAgo: '1 week ago',
    },
    {
      id: 'voice-capture',
      title: '语音捕获 (Tana)',
      description: '语音转文字、快速标签、自动分类',
      icon: Mic,
      href: '#',
      status: 'incubating',
      badge: '孵化中',
      timeAgo: '2 weeks ago',
    },
    {
      id: 'content-capture',
      title: '内容采集 (YouMind)',
      description: 'Twitter、YouTube、公众号、PDF导入',
      icon: ImageIcon,
      href: '#',
      status: 'incubating',
      badge: '孵化中',
      timeAgo: '3 days ago',
    },
  ];

  // 分类（Categories）
  const categories = [
    { id: 'all', name: 'All', icon: Layout, count: boards.length },
    { id: 'ready', name: '已上线', icon: CheckCircle2, count: boards.filter(b => b.status === 'ready').length },
    { id: 'incubating', name: '孵化中', icon: Clock, count: boards.filter(b => b.status === 'incubating').length },
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    // 模拟最近活动数据
    const recents: RecentBoard[] = [
      {
        id: '1',
        title: 'Tuesday, Oct 24th, 2023',
        timeAgo: '2 hours ago',
        href: '/logseq?page=oct-24-2023',
      },
      {
        id: '2',
        title: 'The Psychology of Money',
        timeAgo: '5 hours ago',
        href: '/library',
      },
      {
        id: '3',
        title: 'AI Agents in Daily Productivity',
        timeAgo: 'Yesterday',
        href: '/library',
      },
    ];
    setRecentBoards(recents);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'incubating':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'planned':
        return 'bg-gray-50 text-gray-700 border-gray-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const filteredBoards = selectedCategory === 'all' 
    ? boards 
    : boards.filter(b => b.status === selectedCategory);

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
              onClick={() => navigate('/logseq')}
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

          {/* 分类列表 */}
          <div className="flex-1 overflow-y-auto px-3 py-2">
            <div className="text-xs font-medium text-accent-dark uppercase tracking-wider mb-2 px-2">
              Categories
            </div>
            <div className="space-y-1">
              {categories.map((category) => {
                const Icon = category.icon;
                const isSelected = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={cn(
                      'w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                      isSelected
                        ? 'bg-primary/10 dark:bg-secondary-dark text-primary dark:text-white'
                        : 'text-gray-600 dark:text-white hover:bg-secondary-dark/10 dark:hover:bg-secondary-dark/50'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4" />
                      <span>{category.name}</span>
                    </div>
                    <span className="text-xs text-accent-dark">{category.count}</span>
                  </button>
                );
              })}
            </div>

            {/* Recents */}
            {recentBoards.length > 0 && (
              <div className="mt-6">
                <div className="text-xs font-medium text-accent-dark uppercase tracking-wider mb-2 px-2">
                  Recents
                </div>
                <div className="space-y-1">
                  {recentBoards.map((board) => (
                    <Link
                      key={board.id}
                      to={board.href}
                      className="block px-3 py-2 rounded-lg text-sm text-gray-600 dark:text-white hover:bg-secondary-dark/10 dark:hover:bg-secondary-dark/50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent-dark" />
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
                  className="bg-primary text-white hover:opacity-90 rounded-lg h-10 px-4 font-bold text-sm transition-all shadow-lg shadow-primary/20"
                  onClick={() => navigate('/logseq')}
                >
                  <span className="material-symbols-outlined text-sm mr-2">add_circle</span>
                  New board
                </Button>
                <Button 
                  variant="outline"
                  className="border-secondary-dark/30 bg-secondary-dark/10 dark:bg-secondary-dark hover:bg-secondary-dark/20 dark:hover:bg-secondary-dark/80 rounded-lg h-10 px-4 font-medium transition-all text-gray-700 dark:text-white"
                >
                  <SparklesIcon className="h-4 w-4 mr-2" />
                  Create with AI
                </Button>
              </div>
            </div>

            {/* Recents横向滚动 */}
            {recentBoards.length > 0 && (
              <div className="mb-8">
                <div className="text-sm font-medium text-accent-dark mb-3">Recents</div>
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  {recentBoards.map((board) => (
                    <Link
                      key={board.id}
                      to={board.href}
                      className="flex-shrink-0 w-48 rounded-xl border border-secondary-dark/30 bg-white dark:bg-secondary-dark hover:shadow-md transition-all duration-200 overflow-hidden group"
                    >
                      <div className="h-24 bg-gradient-to-br from-secondary-dark/10 to-secondary-dark/5 dark:from-secondary-dark/50 dark:to-secondary-dark/30" />
                      <div className="p-3">
                        <div className="text-sm font-medium text-gray-900 dark:text-white mb-1 truncate group-hover:text-primary transition-colors font-display">
                          {board.title}
                        </div>
                        <div className="text-xs text-accent-dark">{board.timeAgo}</div>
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

            {/* Boards网格 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBoards.map((board) => {
                const Icon = board.icon;
                return (
                  <Link
                    key={board.id}
                    to={board.href}
                    className="group relative bg-white dark:bg-secondary-dark rounded-xl border border-secondary-dark/30 hover:shadow-lg transition-all duration-300 overflow-hidden"
                  >
                    {/* 卡片顶部图标区域 */}
                    <div className="p-5 pb-3">
                      <div className="flex items-start justify-between mb-3">
                        <div className={cn(
                          'p-2.5 rounded-lg',
                          board.status === 'ready' 
                            ? 'bg-primary/10' 
                            : board.status === 'incubating'
                            ? 'bg-orange-50 dark:bg-orange-900/30'
                            : 'bg-secondary-dark/10 dark:bg-secondary-dark'
                        )}>
                          <Icon className={cn(
                            'h-5 w-5',
                            board.status === 'ready' 
                              ? 'text-primary' 
                              : board.status === 'incubating'
                              ? 'text-orange-600 dark:text-orange-400'
                              : 'text-accent-dark'
                          )} />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            'text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full border',
                            board.status === 'ready'
                              ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400'
                              : board.status === 'incubating'
                              ? 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400'
                              : 'bg-secondary-dark/10 text-accent-dark border-secondary-dark/30'
                          )}>
                            {board.badge}
                          </span>
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                            }}
                            className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-secondary-dark/10 dark:hover:bg-secondary-dark/50 transition-all duration-200"
                          >
                            <MoreVertical className="h-4 w-4 text-accent-dark" />
                          </button>
                        </div>
                      </div>

                      {/* 标题和描述 */}
                      <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1.5 group-hover:text-primary transition-colors font-display leading-snug">
                        {board.title}
                      </h3>
                      {board.description && (
                        <p className="text-xs text-accent-dark line-clamp-2 leading-relaxed italic">
                          {board.description}
                        </p>
                      )}
                    </div>

                    {/* 底部时间戳 */}
                    {board.timeAgo && (
                      <div className="px-5 pb-4 pt-2 border-t border-secondary-dark/10">
                        <div className="text-[10px] text-accent-dark">{board.timeAgo}</div>
                      </div>
                    )}

                    {/* 预览区域（可选） */}
                    {board.preview && (
                      <div className="h-20 bg-gradient-to-br from-secondary-dark/10 to-secondary-dark/5 dark:from-secondary-dark/50 dark:to-secondary-dark/30" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
