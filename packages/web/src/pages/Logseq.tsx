import { useState, useEffect } from 'react';
import { Page, Block, Link, createBlock } from '@notemind/shared';
import ModuleNavBar from '@/components/ModuleNavBar';
import LogseqSidebar from '@/components/logseq/LogseqSidebar';
import LogseqHeader from '@/components/logseq/LogseqHeader';
import LogseqContent from '@/components/logseq/LogseqContent';
import LogseqReferences from '@/components/logseq/LogseqReferences';

export default function Logseq() {
  const [pages, setPages] = useState<Page[]>([]);
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [links, setLinks] = useState<Link[]>([]);

  // 初始化示例数据 - 根据stitchUIUX设计稿
  useEffect(() => {
    const today = new Date();
    const todayPage: Page = {
      id: 'page-today',
      title: 'Tuesday, Oct 24th, 2023',
      slug: 'oct-24-2023',
      createdAt: today,
      updatedAt: today,
    };

    setPages([todayPage]);
    setSelectedPageId(todayPage.id);

    // 创建符合stitchUIUX设计稿的内容
    const todayBlocks: Block[] = [
      {
        ...createBlock('Review morning standup notes from yesterday', 'paragraph', null, todayPage.id),
        id: 'block-1',
        createdAt: today,
        updatedAt: today,
        order: 0,
        content: '☑ Review morning standup notes from yesterday',
      },
      {
        ...createBlock('Finalizing the core architecture for [[Project Alpha]] after discussing with the design team.', 'paragraph', null, todayPage.id),
        id: 'block-2',
        createdAt: today,
        updatedAt: today,
        order: 1,
      },
      {
        ...createBlock('We need to ensure the graph view scales to 10k+ nodes without lag.', 'paragraph', 'block-2', todayPage.id),
        id: 'block-3',
        createdAt: today,
        updatedAt: today,
        order: 0,
      },
      {
        ...createBlock('Task: Schedule follow-up with backend engineers next Monday.', 'paragraph', 'block-2', todayPage.id),
        id: 'block-4',
        createdAt: today,
        updatedAt: today,
        order: 1,
      },
    ];

    setBlocks(todayBlocks);
    
    // 模拟链接数据
    setLinks([
      {
        id: 'link-1',
        sourceId: 'block-2',
        targetId: 'page-project-alpha',
        sourceType: 'block',
        targetType: 'page',
        createdAt: today,
      },
    ]);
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
    setSelectedPageId(pageId || null);
  };

  const handleUpdatePage = (pageId: string, updates: Partial<Page>) => {
    setPages(
      pages.map((p) => (p.id === pageId ? { ...p, ...updates, updatedAt: new Date() } : p))
    );
  };

  const handleCreateBlock = (pageId: string, parentId?: string | null) => {
    const newBlock: Block = {
      ...createBlock('', 'paragraph', parentId || null, pageId),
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

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-[#0a0c0a] overflow-hidden">
      <ModuleNavBar />
      <LogseqHeader
        breadcrumbs={[
          { label: 'Notes', href: '#' },
          { label: selectedPage?.title || 'Untitled' },
        ]}
      />
      <div className="flex-1 flex overflow-hidden min-h-0">
        <LogseqSidebar
          pages={pages}
          selectedPageId={selectedPageId || undefined}
          onSelectPage={handleSelectPage}
          onCreatePage={handleCreatePage}
        />

        {selectedPage ? (
          <>
            <LogseqContent
              page={selectedPage}
              blocks={pageBlocks}
              onUpdatePage={handleUpdatePage}
              onCreateBlock={handleCreateBlock}
              onUpdateBlock={handleUpdateBlock}
              onDeleteBlock={handleDeleteBlock}
            />
            <LogseqReferences
              page={selectedPage}
              links={links}
              onNavigate={handleSelectPage}
            />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-500 dark:text-[#9db8a6] bg-white dark:bg-[#0a0c0a]">
            <div className="text-center">
              <p className="text-base mb-2">选择一个页面开始编辑</p>
              <p className="text-sm">或创建一个新页面</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
