import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import ModuleNavBar from '@/components/ModuleNavBar';
import KnowledgeGraph from '@/components/graph/KnowledgeGraph';
import { graphApi, type GraphNode, type GraphEdge } from '@/services/api';
import { Button } from '@/components/ui/button';
import { BookOpen, FileText } from 'lucide-react';

export default function Graph() {
  const navigate = useNavigate();
  const [nodes, setNodes] = useState<GraphNode[]>([]);
  const [edges, setEdges] = useState<GraphEdge[]>([]);
  const [loading, setLoading] = useState(true);
  const [includeJournals, setIncludeJournals] = useState(true);
  const [includeNotes, setIncludeNotes] = useState(true);

  const fetchGraph = useCallback(() => {
    setLoading(true);
    graphApi
      .getGraph({ includeJournals, includeNotes })
      .then((res) => {
        if (res.success && res.data) {
          setNodes(res.data.nodes);
          setEdges(res.data.edges);
        }
      })
      .finally(() => setLoading(false));
  }, [includeJournals, includeNotes]);

  useEffect(() => {
    fetchGraph();
  }, [fetchGraph]);

  const handleNodeClick = (nodeId: string) => {
    const node = nodes.find((n) => n.id === nodeId);
    if (!node) return;
    if (node.type === 'journal') {
      navigate('/journal');
      return;
    }
    if (node.type === 'note') {
      navigate('/journal');
      return;
    }
    if (node.type === 'source') {
      navigate('/inbox');
      return;
    }
    if (node.type === 'creation') {
      navigate('/');
      return;
    }
    navigate('/journal');
  };

  return (
    <div className="h-screen flex flex-col">
      <ModuleNavBar />
      <div className="border-b flex-shrink-0 flex flex-wrap items-center justify-between gap-4 p-4 bg-background">
        <div className="flex items-center gap-4 min-w-0">
          <h1 className="text-xl font-bold truncate">知识图谱</h1>
          <p className="text-sm text-muted-foreground hidden md:inline truncate">
            建立所有知识的连接关系 · 可切换是否包含 Journals / Notes
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <Button
            variant={includeJournals ? 'default' : 'outline'}
            size="sm"
            onClick={() => setIncludeJournals((v) => !v)}
            title="包含 Journals（日记）"
          >
            <BookOpen className="h-4 w-4 mr-1" />
            Journals
          </Button>
          <Button
            variant={includeNotes ? 'default' : 'outline'}
            size="sm"
            onClick={() => setIncludeNotes((v) => !v)}
            title="包含 Notes（笔记）"
          >
            <FileText className="h-4 w-4 mr-1" />
            Notes
          </Button>
          <Button variant="outline" size="sm" onClick={fetchGraph} disabled={loading}>
            {loading ? '加载…' : '刷新'}
          </Button>
        </div>
      </div>
      <main className="flex-1 min-h-0">
        {loading ? (
          <div className="h-full flex items-center justify-center text-muted-foreground">
            加载图谱…
          </div>
        ) : nodes.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <p>暂无节点</p>
            <p className="text-sm">
              关闭 Journals / Notes 时，仅展示 Sources、Creations 及其连接；开启后纳入日记与笔记。
            </p>
          </div>
        ) : (
          <KnowledgeGraph
            graphData={{ nodes, edges }}
            onNodeClick={handleNodeClick}
          />
        )}
      </main>
    </div>
  );
}
