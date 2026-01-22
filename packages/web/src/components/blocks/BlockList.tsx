import { BlockTree } from '@notemind/shared';
import BlockItem from './BlockItem';
import { useState } from 'react';

interface BlockListProps {
  blocks: BlockTree[];
  onEdit?: (blockId: string) => void;
  onDelete?: (blockId: string) => void;
  onAddChild?: (parentId: string) => void;
  onMove?: (blockId: string, newParentId: string | null, newOrder: number) => void;
}

export default function BlockList({
  blocks,
  onEdit,
  onDelete,
  onAddChild,
  onMove,
}: BlockListProps) {
  const [draggedBlockId, setDraggedBlockId] = useState<string | null>(null);
  const [dragOverBlockId, setDragOverBlockId] = useState<string | null>(null);

  const handleDragStart = (blockId: string) => {
    setDraggedBlockId(blockId);
  };

  const handleDragOver = (blockId: string) => {
    if (draggedBlockId && draggedBlockId !== blockId) {
      setDragOverBlockId(blockId);
    }
  };

  const handleDrop = (targetBlockId: string) => {
    if (draggedBlockId && draggedBlockId !== targetBlockId) {
      // 找到目标块
      const findBlock = (blocks: BlockTree[], id: string): BlockTree | null => {
        for (const block of blocks) {
          if (block.id === id) return block;
          const found = findBlock(block.children, id);
          if (found) return found;
        }
        return null;
      };

      const targetBlock = findBlock(blocks, targetBlockId);
      if (targetBlock && onMove) {
        onMove(draggedBlockId, targetBlock.id, targetBlock.children.length);
      }
    }
    setDraggedBlockId(null);
    setDragOverBlockId(null);
  };

  return (
    <div className="space-y-1">
      {blocks.map((block) => (
        <BlockItem
          key={block.id}
          block={block}
          onEdit={onEdit}
          onDelete={onDelete}
          onAddChild={onAddChild}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        />
      ))}
    </div>
  );
}
