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
  TrendingUp,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { useState, useEffect } from 'react';

interface QuickAccess {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  status: 'ready' | 'incubating' | 'planned';
  badge?: string;
}

interface RecentActivity {
  id: string;
  type: 'page' | 'highlight' | 'note';
  title: string;
  time: string;
  href: string;
}

export default function Home() {
  const navigate = useNavigate();
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([]);

  // 已实现的功能模块
  const readyModules: QuickAccess[] = [
    {
      id: 'library',
      title: 'Library & Reader',
      description: '阅读管理、RSS订阅、文章阅读、高亮',
      icon: BookOpen,
      href: '/library',
      status: 'ready',
      badge: '已上线',
    },
    {
      id: 'daily-review',
      title: 'Daily Review',
      description: '间隔重复、高亮回顾、知识巩固',
      icon: Calendar,
      href: '/daily-review',
      status: 'ready',
      badge: '已上线',
    },
    {
      id: 'logseq',
      title: 'Logseq 编辑器',
      description: '维基风格、双向链接、块引用、查询',
      icon: FileText,
      href: '/logseq',
      status: 'ready',
      badge: '已上线',
    },
    {
      id: 'graph',
      title: '知识图谱',
      description: '可视化知识网络、节点关系',
      icon: Network,
      href: '/graph',
      status: 'ready',
      badge: '已上线',
    },
    {
      id: 'editor',
      title: '双模式编辑器',
      description: '块编辑 + Markdown，流畅写作',
      icon: StickyNote,
      href: '/editor',
      status: 'ready',
      badge: '已上线',
    },
    {
      id: 'ai',
      title: 'AI 助手',
      description: '智能总结、对话问答、内容创作',
      icon: Sparkles,
      href: '/ai',
      status: 'ready',
      badge: '已上线',
    },
  ];

  // 孵化中的功能
  const incubatingModules: QuickAccess[] = [
    {
      id: 'whiteboard',
      title: '白板 (Heptabase)',
      description: '可视化白板、节点连接、思维导图',
      icon: Layout,
      href: '#',
      status: 'incubating',
      badge: '孵化中',
    },
    {
      id: 'voice-capture',
      title: '语音捕获 (Tana)',
      description: '语音转文字、快速标签、自动分类',
      icon: Mic,
      href: '#',
      status: 'incubating',
      badge: '孵化中',
    },
    {
      id: 'content-capture',
      title: '内容采集 (YouMind)',
      description: 'Twitter、YouTube、公众号、PDF导入',
      icon: ImageIcon,
      href: '#',
      status: 'incubating',
      badge: '孵化中',
    },
  ];

  // 计划中的功能
  const plannedModules: QuickAccess[] = [
    {
      id: 'browser-extension',
      title: '浏览器插件',
      description: '网页高亮、快速保存、稍后读',
      icon: Zap,
      href: '#',
      status: 'planned',
      badge: '待开发',
    },
    {
      id: 'ios-app',
      title: 'iOS App',
      description: '移动端快速捕获、语音输入',
      icon: Database,
      href: '#',
      status: 'planned',
      badge: '待开发',
    },
  ];

  useEffect(() => {
    // 模拟最近活动数据
    const activities: RecentActivity[] = [
      {
        id: '1',
        type: 'page',
        title: 'Tuesday, Oct 24th, 2023',
        time: '2 hours ago',
        href: '/logseq?page=oct-24-2023',
      },
      {
        id: '2',
        type: 'highlight',
        title: 'The Psychology of Money',
        time: '5 hours ago',
        href: '/library',
      },
      {
        id: '3',
        type: 'note',
        title: 'AI Agents in Daily Productivity',
        time: 'Yesterday',
        href: '/library',
      },
    ];
    setRecentActivities(activities);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'incubating':
        return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
      case 'planned':
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ready':
        return <CheckCircle2 className="h-3 w-3" />;
      case 'incubating':
        return <Clock className="h-3 w-3" />;
      case 'planned':
        return <Zap className="h-3 w-3" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* 顶部欢迎区域 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold font-display text-gray-900 dark:text-white mb-2">
                欢迎回来
              </h1>
              <p className="text-accent-dark text-sm">继续你的知识管理工作</p>
            </div>
            <Button
              onClick={() => navigate('/library')}
              className="bg-primary text-white hover:opacity-90"
            >
              <BookOpen className="h-4 w-4 mr-2" />
              开始阅读
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左侧：主要功能模块 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 已上线功能 */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold font-display text-gray-900 dark:text-white">
                  已上线功能
                </h2>
                <span className="text-xs text-accent-dark">
                  {readyModules.length} 个模块可用
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {readyModules.map((module) => {
                  const Icon = module.icon;
                  return (
                    <Link
                      key={module.id}
                      to={module.href}
                      className="group p-5 rounded-xl bg-white dark:bg-secondary-dark border border-secondary-dark/30 hover:border-primary/50 transition-all hover:shadow-lg"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full flex items-center gap-1 ${getStatusColor(
                            module.status
                          )}`}
                        >
                          {getStatusIcon(module.status)}
                          {module.badge}
                        </span>
                      </div>
                      <h3 className="font-bold text-base mb-1 font-display text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                        {module.title}
                      </h3>
                      <p className="text-xs text-accent-dark line-clamp-2">
                        {module.description}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* 孵化中功能 */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold font-display text-gray-900 dark:text-white">
                  孵化中
                </h2>
                <span className="text-xs text-accent-dark">
                  {incubatingModules.length} 个模块开发中
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {incubatingModules.map((module) => {
                  const Icon = module.icon;
                  return (
                    <div
                      key={module.id}
                      className="p-4 rounded-xl bg-white/50 dark:bg-secondary-dark/50 border border-secondary-dark/20 opacity-75"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                          <Icon className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                        </div>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full flex items-center gap-1 ${getStatusColor(
                            module.status
                          )}`}
                        >
                          {getStatusIcon(module.status)}
                          {module.badge}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm mb-1 font-display text-gray-900 dark:text-white">
                        {module.title}
                      </h3>
                      <p className="text-xs text-accent-dark line-clamp-2">
                        {module.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 待开发功能 */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold font-display text-gray-900 dark:text-white">
                  待开发
                </h2>
                <span className="text-xs text-accent-dark">
                  {plannedModules.length} 个模块计划中
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {plannedModules.map((module) => {
                  const Icon = module.icon;
                  return (
                    <div
                      key={module.id}
                      className="p-4 rounded-xl bg-white/30 dark:bg-secondary-dark/30 border border-secondary-dark/10 opacity-60"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                          <Icon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                        </div>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full flex items-center gap-1 ${getStatusColor(
                            module.status
                          )}`}
                        >
                          {getStatusIcon(module.status)}
                          {module.badge}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm mb-1 font-display text-gray-900 dark:text-white">
                        {module.title}
                      </h3>
                      <p className="text-xs text-accent-dark line-clamp-2">
                        {module.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* 右侧：最近活动和统计 */}
          <div className="space-y-6">
            {/* 最近活动 */}
            <section className="p-5 rounded-xl bg-white dark:bg-secondary-dark border border-secondary-dark/30">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-base font-display text-gray-900 dark:text-white">
                  最近活动
                </h3>
                <Button variant="ghost" size="sm" className="text-xs text-accent-dark">
                  查看全部
                </Button>
              </div>
              <div className="space-y-3">
                {recentActivities.map((activity) => (
                  <Link
                    key={activity.id}
                    to={activity.href}
                    className="block p-3 rounded-lg hover:bg-secondary-dark/10 dark:hover:bg-secondary-dark/50 transition-colors group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-1.5 bg-primary/10 rounded">
                        {activity.type === 'page' && (
                          <FileText className="h-3 w-3 text-primary" />
                        )}
                        {activity.type === 'highlight' && (
                          <BookOpen className="h-3 w-3 text-primary" />
                        )}
                        {activity.type === 'note' && (
                          <StickyNote className="h-3 w-3 text-primary" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-primary transition-colors truncate">
                          {activity.title}
                        </p>
                        <p className="text-xs text-accent-dark mt-0.5">{activity.time}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* 快速操作 */}
            <section className="p-5 rounded-xl bg-white dark:bg-secondary-dark border border-secondary-dark/30">
              <h3 className="font-bold text-base font-display text-gray-900 dark:text-white mb-4">
                快速操作
              </h3>
              <div className="space-y-2">
                <Button
                  onClick={() => navigate('/library')}
                  variant="outline"
                  className="w-full justify-start"
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  打开 Library
                </Button>
                <Button
                  onClick={() => navigate('/logseq')}
                  variant="outline"
                  className="w-full justify-start"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  新建页面
                </Button>
                <Button
                  onClick={() => navigate('/daily-review')}
                  variant="outline"
                  className="w-full justify-start"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  每日回顾
                </Button>
                <Button
                  onClick={() => navigate('/graph')}
                  variant="outline"
                  className="w-full justify-start"
                >
                  <Network className="h-4 w-4 mr-2" />
                  查看图谱
                </Button>
              </div>
            </section>

            {/* 统计信息 */}
            <section className="p-5 rounded-xl bg-white dark:bg-secondary-dark border border-secondary-dark/30">
              <h3 className="font-bold text-base font-display text-gray-900 dark:text-white mb-4">
                数据统计
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-accent-dark">总页面数</span>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">24</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-accent-dark">高亮数量</span>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">1,248</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-accent-dark">连续天数</span>
                  <span className="text-lg font-bold text-primary">15 天</span>
                </div>
                <div className="pt-3 border-t border-secondary-dark/20">
                  <div className="flex items-center gap-2 text-xs text-accent-dark">
                    <TrendingUp className="h-3 w-3" />
                    <span>本周新增 12 个高亮</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
