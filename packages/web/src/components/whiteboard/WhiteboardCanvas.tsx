import { useCallback, useMemo, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  type Node,
  type Edge,
  type Connection,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import type { WhiteboardCard } from '@/services/api';
import WhiteboardCardNode from './WhiteboardCardNode';

const CARD_WIDTH = 280;
const CARD_HEIGHT = 170;
const GAP = 32;
const COLS = 4;

function cardsToNodes(cards: WhiteboardCard[]): Node[] {
  return cards.map((card, i) => {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    return {
      id: card.id,
      type: 'card',
      position: { x: col * (CARD_WIDTH + GAP), y: row * (CARD_HEIGHT + GAP) },
      data: card,
    };
  });
}

interface WhiteboardCanvasProps {
  cards: WhiteboardCard[];
  onCardClick?: (card: WhiteboardCard) => void;
}

export default function WhiteboardCanvas({ cards, onCardClick }: WhiteboardCanvasProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  useEffect(() => {
    setNodes(cardsToNodes(cards));
  }, [cards, setNodes]);

  const onConnect = useCallback((params: Connection) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      const card = node.data as WhiteboardCard;
      onCardClick?.(card);
    },
    [onCardClick]
  );

  const nodeTypes = useMemo(() => ({ card: WhiteboardCardNode }), []);

  return (
    <div className="w-full h-full [&_.react-flow__attribution]:hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.2}
        maxZoom={1.5}
        defaultEdgeOptions={{ type: 'smoothstep', animated: false }}
        connectOnClick={false}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} className="bg-muted/30" />
        <Controls className="!shadow-md !border-border !bg-card !rounded-lg" />
        <MiniMap
          className="!bg-card !border !border-border !rounded-lg"
          nodeColor={(n) => {
            const c = n.data as WhiteboardCard;
            if (c.type === 'source') return c.subType === 'journal' ? '#f59e0b' : '#3b82f6';
            if (c.type === 'note') return '#10b981';
            return '#8b5cf6';
          }}
        />
      </ReactFlow>
    </div>
  );
}
