import { useState, useEffect } from 'react';
import { Page, Block, createBlock } from '@notemind/shared';
import PageList from '@/components/logseq/PageList';
import PageEditor from '@/components/logseq/PageEditor';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export default function Logseq() {
  const [pages, setPages] = useState<Page[]>([]);
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // 初始化示例数据
  useEffect(() => {
    const defaultPage: Page = {
      id: 'page-1',
      title: '欢迎',
      slug: 'welcome',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setPages([defaultPage]);
    setSelectedPageId(defaultPage.id);

    const defaultBlock: Block = {
      ...createBlock('这是一个示例块。你可以使用 [[页面链接]] 和 ((块引用))。', 'paragraph', null, defaultPage.id),
      id: 'block-1',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setBlocks([defaultBlock]);
  }, []);

  const selectedPage = pages.find((p) => p.id === selectedPageId);
  const pageBlocks = selectedPage
    ? blocks.filter((b) => b.pageId === selectedPageId)
    : [];

  const handleCreatePage = () => {
    const newPage: Page = {
      id: `page-${Date.now()}`,
      title: '新页面',
      slug: `page-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setPages([...pages, newPage]);
    setSelectedPageId(newPage.id);
  };

  const handleSelectPage = (pageId: string) => {
    setSelectedPageId(pageId);
  };

  const handleUpdatePage = (pageId: string, updates: Partial<Page>) => {
    setPages(
      pages.map((p) => (p.id === pageId ? { ...p, ...updates, updatedAt: new Date() } : p))
    );
  };

  const handleCreateBlock = (pageId: string, parentId?: string | null) => {
    const newBlock: Block = {
      ...createBlock('新块', 'paragraph', parentId || null, pageId),
      id: `block-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setBlocks([...blocks, newBlock]);
  };

  const handleUpdateBlock = (blockId: string, updates: Partial<Block>) => {
    setBlocks(
      blocks.map((b) =>
        b.id === blockId ? { ...b, ...updates, updatedAt: new Date() } : b
      )
    );
  };

  const handleDeleteBlock = (blockId: string) => {
    setBlocks(blocks.filter((b) => b.id !== blockId));
  };

  const filteredPages = pages.filter((page) =>
    page.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen flex flex-col">
      <div className="border-b p-4">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">Logseq 风格编辑器</h1>
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="搜索页面..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-md bg-background"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <PageList
          pages={filteredPages}
          selectedPageId={selectedPageId || undefined}
          onSelectPage={handleSelectPage}
          onCreatePage={handleCreatePage}
        />

        {selectedPage ? (
          <PageEditor
            page={selectedPage}
            blocks={pageBlocks}
            onUpdatePage={handleUpdatePage}
            onUpdateBlock={handleUpdateBlock}
            onCreateBlock={handleCreateBlock}
            onDeleteBlock={handleDeleteBlock}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            选择一个页面开始编辑
          </div>
        )}
      </div>
    </div>
  );
}
