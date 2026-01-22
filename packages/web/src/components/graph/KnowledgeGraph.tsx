import { useEffect, useRef, useState } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { GraphNode, GraphEdge, Link, Page } from '@notemind/shared';
import { Button } from '@/components/ui/button';
import { Search, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface KnowledgeGraphProps {
  pages?: Page[];
  links?: Link[];
  graphData?: { nodes: GraphNode[]; edges: GraphEdge[] };
  onNodeClick?: (nodeId: string) => void;
}

const NODE_COLORS: Record<string, string> = {
  page: '#3b82f6',
  block: '#10b981',
  tag: '#8b5cf6',
  journal: '#f59e0b',
  note: '#06b6d4',
  source: '#ec4899',
  creation: '#22c55e',
};

export default function KnowledgeGraph({
  pages = [],
  links = [],
  graphData,
  onNodeClick,
}: KnowledgeGraphProps) {
  const graphRef = useRef<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightNodes, setHighlightNodes] = useState<Set<string>>(new Set());
  const [highlightLinks, setHighlightLinks] = useState<Set<string>>(new Set());

  const nodes: GraphNode[] = graphData
    ? graphData.nodes
    : pages.map((p) => ({ id: p.id, label: p.title, type: 'page' as const, group: 1 }));
  const edges: GraphEdge[] = graphData
    ? graphData.edges
    : links.map((l) => ({ source: l.sourceId, target: l.targetId, value: 1 }));

  // 搜索高亮
  useEffect(() => {
    if (!searchQuery) {
      setHighlightNodes(new Set());
      setHighlightLinks(new Set());
      return;
    }

    const query = searchQuery.toLowerCase();
    const matchedNodes = new Set(
      nodes
        .filter((node) => node.label.toLowerCase().includes(query))
        .map((node) => node.id)
    );

    const matchedLinks = new Set(
      edges
        .filter(
          (edge) =>
            matchedNodes.has(edge.source as string) ||
            matchedNodes.has(edge.target as string)
        )
        .map((edge) => `${edge.source}-${edge.target}`)
    );

    setHighlightNodes(matchedNodes);
    setHighlightLinks(matchedLinks);
  }, [searchQuery, nodes, edges]);

  const handleNodeClick = (node: GraphNode) => {
    onNodeClick?.(node.id);
  };

  const handleZoomIn = () => {
    if (graphRef.current) {
      graphRef.current.zoom(graphRef.current.zoom() * 1.2, 400);
    }
  };

  const handleZoomOut = () => {
    if (graphRef.current) {
      graphRef.current.zoom(graphRef.current.zoom() * 0.8, 400);
    }
  };

  const handleReset = () => {
    if (graphRef.current) {
      graphRef.current.zoomToFit(400);
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      <div className="border-b p-4 flex items-center gap-4">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索节点..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-md bg-background"
            />
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={handleZoomIn}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={handleZoomOut}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 border">
        {nodes.length === 0 ? (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <p>还没有节点，创建页面和链接后会自动生成图谱</p>
          </div>
        ) : (
          <ForceGraph2D
            ref={graphRef}
            graphData={{ nodes, links: edges }}
            nodeLabel={(node: GraphNode) => node.label}
            nodeColor={(node: GraphNode) => {
              if (highlightNodes.size > 0 && !highlightNodes.has(node.id)) {
                return '#ccc';
              }
              return NODE_COLORS[node.type] ?? '#64748b';
            }}
            linkColor={(link: GraphEdge) => {
              const linkId = `${link.source}-${link.target}`;
              if (highlightLinks.size > 0 && !highlightLinks.has(linkId)) {
                return '#e5e7eb';
              }
              return '#94a3b8';
            }}
            nodeVal={(node: GraphNode) => {
              const connections = edges.filter(
                (e) => e.source === node.id || e.target === node.id
              ).length;
              return Math.max(5, Math.min(20, connections * 2));
            }}
            linkWidth={(link: GraphEdge) => {
              const linkId = `${link.source}-${link.target}`;
              return highlightLinks.has(linkId) ? 3 : 1;
            }}
            onNodeClick={handleNodeClick}
            cooldownTicks={100}
            onEngineStop={() => {
              if (graphRef.current) {
                graphRef.current.zoomToFit(400);
              }
            }}
          />
        )}
      </div>
    </div>
  );
}
