import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { journalsApi } from '@/services/api';
import JournalSidebar from '@/components/journals/JournalSidebar';
import JournalHeader from '@/components/journals/JournalHeader';
import LogseqContent from '@/components/logseq/LogseqContent';
import { Block, Page } from '@notemind/shared';

interface Journal {
  id: string;
  title: string;
  slug: string;
  journalDate: string;
  journalType: 'daily' | 'weekly' | 'project' | 'custom';
  createdAt: number;
  updatedAt: number;
}

export default function Journals() {
  const navigate = useNavigate();
  const { date } = useParams<{ date?: string }>();
  const [journal, setJournal] = useState<Journal | null>(null);
  const [page, setPage] = useState<Page | null>(null);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [loading, setLoading] = useState(false);

  // 默认加载今天的Journal
  useEffect(() => {
    const targetDate = date || new Date().toISOString().split('T')[0];
    loadDailyJournal(targetDate);
  }, [date]);

  const loadDailyJournal = async (targetDate: string) => {
    setLoading(true);
    try {
      const response = await journalsApi.getDaily(targetDate);
      if (response.success && response.data) {
        const data = response.data;
        setJournal(data);
        setPage({
          id: data.id,
          title: data.title,
          slug: data.slug,
          journalDate: data.journalDate,
          journalType: data.journalType,
          createdAt: new Date(data.createdAt),
          updatedAt: new Date(data.updatedAt),
        });
        setBlocks(data.blocks || []);
      }
    } catch (error) {
      console.error('Failed to load daily journal:', error);
    }
    setLoading(false);
  };

  const handleSelectDate = (date: string) => {
    navigate(`/journals/daily/${date}`);
  };

  const handleUpdatePage = async (pageId: string, updates: Partial<Page>) => {
    try {
      const response = await journalsApi.update(pageId, updates);
      if (response.success && response.data) {
        setPage({ ...page!, ...updates });
      }
    } catch (error) {
      console.error('Failed to update journal:', error);
    }
  };

  const handleCreateBlock = async (pageId: string, parentId?: string | null) => {
    // TODO: 实现Block创建API
    console.log('Create block:', pageId, parentId);
    // 临时在前端创建
    const newBlock: Block = {
      id: `block-${Date.now()}`,
      content: '',
      type: 'paragraph',
      parentId: parentId || null,
      pageId,
      order: blocks.length,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setBlocks([...blocks, newBlock]);
  };

  const handleUpdateBlock = async (blockId: string, updates: Partial<Block>) => {
    // TODO: 实现Block更新API
    console.log('Update block:', blockId, updates);
    setBlocks(
      blocks.map((b) =>
        b.id === blockId ? { ...b, ...updates, updatedAt: new Date() } : b
      )
    );
  };

  const handleDeleteBlock = async (blockId: string) => {
    // TODO: 实现Block删除API
    console.log('Delete block:', blockId);
    setBlocks(blocks.filter((b) => b.id !== blockId));
  };

  const currentDate = date || new Date().toISOString().split('T')[0];

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-white dark:bg-[#0a0c0a]">
        <div className="text-slate-500 dark:text-[#9db8a6]">Loading...</div>
      </div>
    );
  }

  if (!journal || !page) {
    return (
      <div className="h-screen flex items-center justify-center bg-white dark:bg-[#0a0c0a]">
        <div className="text-center text-slate-500 dark:text-[#9db8a6]">
          <p className="text-base mb-2">Journal not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-[#0a0c0a] overflow-hidden">
      <JournalHeader date={currentDate} title={journal.title} />

      <div className="flex-1 flex overflow-hidden">
        <JournalSidebar selectedDate={currentDate} onSelectDate={handleSelectDate} />

        <LogseqContent
          page={page}
          blocks={blocks}
          onUpdatePage={handleUpdatePage}
          onCreateBlock={handleCreateBlock}
          onUpdateBlock={handleUpdateBlock}
          onDeleteBlock={handleDeleteBlock}
        />
      </div>
    </div>
  );
}
