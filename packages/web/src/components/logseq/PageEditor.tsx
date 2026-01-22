import { Page, Block, buildBlockTree } from '@notemind/shared';
import BlockList from '@/components/blocks/BlockList';

interface PageEditorProps {
  page: Page;
  blocks: Block[];
  onUpdatePage: (pageId: string, updates: Partial<Page>) => void;
  onCreateBlock: (pageId: string, parentId?: string | null) => void;
  onDeleteBlock: (blockId: string) => void;
}

export default function PageEditor({
  page,
  blocks,
  onUpdatePage,
  onCreateBlock,
  onDeleteBlock,
}: PageEditorProps) {
  const blockTree = buildBlockTree(blocks);

  return (
    <div className="flex-1 p-6 space-y-6">
      <div>
        <input
          type="text"
          value={page.title}
          onChange={(e) => onUpdatePage(page.id, { title: e.target.value })}
          className="text-3xl font-bold bg-transparent border-none outline-none w-full"
          placeholder="页面标题"
        />
        <p className="text-sm text-muted-foreground mt-2">
          Slug: {page.slug}
        </p>
      </div>

      <div className="space-y-4">
        <BlockList
          blocks={blockTree}
          onEdit={setEditingBlockId}
          onDelete={onDeleteBlock}
          onAddChild={(parentId) => onCreateBlock(page.id, parentId)}
        />
      </div>
    </div>
  );
}
