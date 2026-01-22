import { useState } from 'react';
import { BlockTree, buildBlockTree, createBlock } from '@notemind/shared';
import BlockList from '@/components/blocks/BlockList';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export default function Blocks() {
  const [blocks, setBlocks] = useState<BlockTree[]>([]);

  const handleAddBlock = () => {
    const newBlock = {
      ...createBlock('新块', 'paragraph', null, 'default-page'),
      id: `block-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      children: [],
    };
    setBlocks([...blocks, newBlock]);
  };

  const handleAddChild = (parentId: string) => {
    const newBlock = {
      ...createBlock('子块', 'paragraph', parentId, 'default-page'),
      id: `block-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      children: [],
    };

    const addChildToBlock = (blockList: BlockTree[]): BlockTree[] => {
      return blockList.map((block) => {
        if (block.id === parentId) {
          return {
            ...block,
            children: [...block.children, newBlock],
          };
        }
        return {
          ...block,
          children: addChildToBlock(block.children),
        };
      });
    };

    setBlocks(addChildToBlock(blocks));
  };

  const handleDelete = (blockId: string) => {
    const removeBlock = (blockList: BlockTree[]): BlockTree[] => {
      return blockList
        .filter((block) => block.id !== blockId)
        .map((block) => ({
          ...block,
          children: removeBlock(block.children),
        }));
    };
    setBlocks(removeBlock(blocks));
  };

  const handleMove = (
    blockId: string,
    newParentId: string | null,
    newOrder: number
  ) => {
    // 实现块移动逻辑
    console.log('Move block', blockId, 'to parent', newParentId, 'at', newOrder);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">块系统</h1>
          <p className="text-muted-foreground">
            支持嵌套、拖拽、引用的块编辑器
          </p>
        </div>
        <Button onClick={handleAddBlock}>
          <Plus className="h-4 w-4 mr-2" />
          添加块
        </Button>
      </div>

      <div className="border rounded-lg p-4 min-h-[400px]">
        {blocks.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p>还没有块，点击上方按钮添加一个</p>
          </div>
        ) : (
          <BlockList
            blocks={blocks}
            onAddChild={handleAddChild}
            onDelete={handleDelete}
            onMove={handleMove}
          />
        )}
      </div>
    </div>
  );
}
