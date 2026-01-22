import { BlockTree } from '@notemind/shared';
import { useState } from 'react';
import { GripVertical, Plus, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface BlockItemProps {
  block: BlockTree;
  level?: number;
  onEdit?: (blockId: string) => void;
  onDelete?: (blockId: string) => void;
  onAddChild?: (parentId: string) => void;
  onDragStart?: (blockId: string) => void;
  onDragOver?: (blockId: string) => void;
  onDrop?: (targetBlockId: string) => void;
}

export default function BlockItem({
  block,
  level = 0,
  onEdit,
  onDelete,
  onAddChild,
  onDragStart,
  onDragOver,
  onDrop,
}: BlockItemProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('blockId', block.id);
    onDragStart?.(block.id);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
    onDragOver?.(block.id);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const draggedBlockId = e.dataTransfer.getData('blockId');
    if (draggedBlockId !== block.id) {
      onDrop?.(block.id);
    }
  };

  return (
    <div
      className={`group relative ${
        isDragging ? 'opacity-50' : ''
      } ${isDragOver ? 'ring-2 ring-primary' : ''}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{ paddingLeft: `${level * 24}px` }}
    >
      <div className="flex items-start gap-2 py-1 hover:bg-muted/50 rounded px-2">
        <button
          className="opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing"
          aria-label="拖拽"
        >
          <GripVertical className="h-4 w-4 text-muted-foreground" />
        </button>

        <div className="flex-1 min-w-0">
          <div
            className="prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: block.content }}
          />

          {block.children.length > 0 && (
            <div className="mt-2 space-y-1">
              {block.children.map((child) => (
                <BlockItem
                  key={child.id}
                  block={child}
                  level={level + 1}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onAddChild={onAddChild}
                  onDragStart={onDragStart}
                  onDragOver={onDragOver}
                  onDrop={onDrop}
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={() => onAddChild?.(block.id)}
            aria-label="添加子块"
          >
            <Plus className="h-3 w-3" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <MoreHorizontal className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit?.(block.id)}>
                编辑
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete?.(block.id)}
                className="text-destructive"
              >
                删除
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
