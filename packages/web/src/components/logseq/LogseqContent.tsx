import { Page, Block, buildBlockTree } from '@notemind/shared';
import LogseqBlock from './LogseqBlock';

interface LogseqContentProps {
  page: Page;
  blocks: Block[];
  onUpdatePage: (pageId: string, updates: Partial<Page>) => void;
  onCreateBlock: (pageId: string, parentId?: string | null) => void;
  onUpdateBlock: (blockId: string, updates: Partial<Block>) => void;
  onDeleteBlock: (blockId: string) => void;
}

export default function LogseqContent({
  page,
  blocks,
  onUpdatePage,
  onCreateBlock,
  onUpdateBlock,
  onDeleteBlock,
}: LogseqContentProps) {
  const blockTree = buildBlockTree(blocks);

  const blockCount = blocks.length;
  const linkCount = blocks.filter((b) => b.content.includes('[[')).length;

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-[#0a0c0a] overflow-hidden">
      {/* 可滚动编辑器容器 */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-8 py-12">
          {/* 页面标题 - stitchUIUX设计 */}
          <div className="mb-10">
            <input
              type="text"
              value={page.title}
              onChange={(e) => onUpdatePage(page.id, { title: e.target.value })}
              className="text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2 bg-transparent border-none outline-none w-full"
              placeholder="页面标题"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
            <p className="text-slate-500 dark:text-[#9db8a6] text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">database</span>
              {blockCount} blocks in this entry • {linkCount} linked references
            </p>
          </div>

          {/* 块编辑器布局 */}
          <div className="space-y-4">
            {blockTree.length === 0 ? (
              <div className="group relative flex gap-3 opacity-30 hover:opacity-100 transition-opacity">
                <div className="w-5 flex flex-col items-center pt-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-[#29382e]" />
                </div>
                <div className="flex-1">
                  <span className="text-slate-500 text-base">
                    Press{' '}
                    <kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-[#111813] rounded border border-slate-200 dark:border-[#29382e] text-[10px]">
                      Enter
                    </kbd>{' '}
                    to add a new block...
                  </span>
                </div>
              </div>
            ) : (
              blockTree.map((block) => (
                <LogseqBlock
                  key={block.id}
                  block={block}
                  level={0}
                  pageId={page.id}
                  onCreateBlock={onCreateBlock}
                  onUpdateBlock={onUpdateBlock}
                  onDeleteBlock={onDeleteBlock}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
