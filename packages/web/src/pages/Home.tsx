import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { FileText, Database, Network, BookOpen, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">NoteMind</h1>
        <p className="text-xl text-muted-foreground">
          五合一知识管理平台
        </p>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          整合 Heptabase、Tana、YouMind、Logseq、Readwise 五大工具核心功能
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        <div className="p-6 border rounded-lg space-y-3">
          <FileText className="h-8 w-8 text-primary" />
          <h3 className="font-semibold text-lg">编辑器</h3>
          <p className="text-sm text-muted-foreground">
            支持块编辑和 Markdown 双模式
          </p>
          <div className="flex gap-2 flex-wrap">
            <Link to="/editor">
              <Button variant="outline" size="sm">
                体验编辑器
              </Button>
            </Link>
            <Link to="/blocks">
              <Button variant="outline" size="sm">
                块系统
              </Button>
            </Link>
            <Link to="/logseq">
              <Button variant="outline" size="sm">
                Logseq
              </Button>
            </Link>
          </div>
        </div>

        <div className="p-6 border rounded-lg space-y-3">
          <Database className="h-8 w-8 text-primary" />
          <h3 className="font-semibold text-lg">数据管理</h3>
          <p className="text-sm text-muted-foreground">
            SQLite + CRDT 本地优先同步
          </p>
        </div>

        <div className="p-6 border rounded-lg space-y-3">
          <Network className="h-8 w-8 text-primary" />
          <h3 className="font-semibold text-lg">知识图谱</h3>
          <p className="text-sm text-muted-foreground">
            基于双向链接自动生成
          </p>
          <Link to="/graph">
            <Button variant="outline" size="sm">
              查看图谱
            </Button>
          </Link>
        </div>

        <div className="p-6 border rounded-lg space-y-3">
          <BookOpen className="h-8 w-8 text-primary" />
          <h3 className="font-semibold text-lg">阅读管理</h3>
          <p className="text-sm text-muted-foreground">
            RSS、高亮、稍后读
          </p>
          <Link to="/readwise">
            <Button variant="outline" size="sm">
              阅读管理
            </Button>
          </Link>
        </div>

        <div className="p-6 border rounded-lg space-y-3">
          <Sparkles className="h-8 w-8 text-primary" />
          <h3 className="font-semibold text-lg">AI 增强</h3>
          <p className="text-sm text-muted-foreground">
            自动分类、总结、问答
          </p>
          <Link to="/ai">
            <Button variant="outline" size="sm">
              体验AI
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
