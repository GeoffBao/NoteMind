import { Block, BlockType } from './index';

export interface BlockTree extends Block {
  children: BlockTree[];
}

export interface BlockReference {
  blockId: string;
  pageId?: string;
  text?: string;
}

export interface BlockDragData {
  blockId: string;
  parentId: string | null;
  order: number;
}

export interface BlockMoveOperation {
  blockId: string;
  newParentId: string | null;
  newOrder: number;
}

export function createBlock(
  content: string,
  type: BlockType = 'paragraph',
  parentId: string | null = null,
  pageId: string
): Omit<Block, 'id' | 'createdAt' | 'updatedAt'> {
  return {
    content,
    type,
    parentId,
    pageId,
    order: 0,
    metadata: {},
  };
}

export function buildBlockTree(blocks: Block[]): BlockTree[] {
  const blockMap = new Map<string, BlockTree>();
  const roots: BlockTree[] = [];

  // 创建所有节点的映射
  blocks.forEach((block) => {
    blockMap.set(block.id, { ...block, children: [] });
  });

  // 构建树结构
  blocks.forEach((block) => {
    const treeNode = blockMap.get(block.id)!;
    if (block.parentId === null) {
      roots.push(treeNode);
    } else {
      const parent = blockMap.get(block.parentId);
      if (parent) {
        parent.children.push(treeNode);
      }
    }
  });

  // 按 order 排序
  const sortByOrder = (nodes: BlockTree[]) => {
    nodes.sort((a, b) => a.order - b.order);
    nodes.forEach((node) => sortByOrder(node.children));
  };

  sortByOrder(roots);
  return roots;
}
