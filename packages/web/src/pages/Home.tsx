import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import FeatureCard from '@/components/ui/feature-card';
import {
  FileText,
  Network,
  Sparkles,
  BookOpen,
  Zap,
  Database,
  ArrowRight,
  Play,
  Download,
  BookOpen as BookOpenIcon,
} from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-8">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold tracking-tight">
            NoteMind
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            五合一知识管理平台
          </p>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            整合 Heptabase、Tana、YouMind、Logseq、Readwise 五大工具核心功能
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center justify-center gap-4 pt-4">
          <Button size="lg" asChild>
            <Link to="/editor">
              <Play className="h-4 w-4 mr-2" />
              快速开始
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/logseq">
              <Download className="h-4 w-4 mr-2" />
              导入数据
            </Link>
          </Button>
          <Button size="lg" variant="ghost" asChild>
            <Link to="/">
              <BookOpenIcon className="h-4 w-4 mr-2" />
              查看教程
            </Link>
          </Button>
        </div>
      </div>

      {/* 主要工作区 - 大卡片 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FeatureCard
          icon={FileText}
          title="编辑器"
          description="支持块编辑和 Markdown 双模式，流畅的写作体验"
          href="/editor"
          variant="primary"
          badge="核心功能"
          badgeVariant="default"
          actions={
            <>
              <Button asChild>
                <Link to="/editor">体验编辑器</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link to="/blocks">
                  块系统 <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </>
          }
        />

        <FeatureCard
          icon={Network}
          title="知识图谱"
          description="基于双向链接自动生成，可视化你的知识网络"
          href="/graph"
          variant="primary"
          badge="核心功能"
          badgeVariant="default"
          actions={
            <Button asChild>
              <Link to="/graph">查看图谱</Link>
            </Button>
          }
        />
      </div>

      {/* 快速入口 - 中等卡片 */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">快速入口</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FeatureCard
            icon={Zap}
            title="快速捕获"
            description="使用 Cmd+K 快速捕获想法和笔记"
            href="/editor"
            variant="secondary"
            badge="快捷键"
            badgeVariant="accent"
            actions={
              <Button variant="outline" size="sm" asChild>
                <Link to="/editor">开始捕获</Link>
              </Button>
            }
          />

          <FeatureCard
            icon={Sparkles}
            title="AI 助手"
            description="智能增强：自动分类、总结、问答和创作"
            href="/ai"
            variant="secondary"
            badge="AI增强"
            badgeVariant="accent"
            actions={
              <Button variant="outline" size="sm" asChild>
                <Link to="/ai">体验AI</Link>
              </Button>
            }
          />
        </div>
      </div>

      {/* 系统功能 - 小卡片 */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">系统功能</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FeatureCard
            icon={BookOpen}
            title="阅读管理"
            description="RSS、高亮、稍后读，统一管理你的阅读内容"
            href="/readwise"
            variant="secondary"
            actions={
              <Button variant="ghost" size="sm" asChild>
                <Link to="/readwise">阅读管理</Link>
              </Button>
            }
          />

          <FeatureCard
            icon={Database}
            title="数据管理"
            description="SQLite + CRDT 本地优先同步，数据完全掌控"
            variant="secondary"
            actions={
              <Button variant="ghost" size="sm" disabled>
                即将推出
              </Button>
            }
          />

          <FeatureCard
            icon={FileText}
            title="Logseq 模式"
            description="维基风格编辑器，支持双向链接和块引用"
            href="/logseq"
            variant="secondary"
            actions={
              <Button variant="ghost" size="sm" asChild>
                <Link to="/logseq">打开 Logseq</Link>
              </Button>
            }
          />
        </div>
      </div>

      {/* 工作流提示 */}
      <div className="border-t pt-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h3 className="text-lg font-semibold">推荐工作流</h3>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span className="px-3 py-1 bg-muted rounded-full">捕获</span>
            <ArrowRight className="h-4 w-4" />
            <span className="px-3 py-1 bg-muted rounded-full">整理</span>
            <ArrowRight className="h-4 w-4" />
            <span className="px-3 py-1 bg-muted rounded-full">连接</span>
            <ArrowRight className="h-4 w-4" />
            <span className="px-3 py-1 bg-muted rounded-full">创作</span>
            <ArrowRight className="h-4 w-4" />
            <span className="px-3 py-1 bg-muted rounded-full">回顾</span>
          </div>
          <p className="text-sm text-muted-foreground">
            从快速捕获想法开始，通过整理和连接构建知识网络，最终创作和回顾
          </p>
        </div>
      </div>
    </div>
  );
}
