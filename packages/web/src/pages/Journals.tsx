import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { journalsApi } from '@/services/api';
import ModuleNavBar from '@/components/ModuleNavBar';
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
  const [loading, setLoading] = useState(true); // 初始为true，确保显示加载状态
  const [error, setError] = useState<string | null>(null);

  // 如果没有date参数，自动重定向到今天的日期
  useEffect(() => {
    if (!date) {
      const today = new Date().toISOString().split('T')[0];
      navigate(`/journals/daily/${today}`, { replace: true });
      return;
    }
  }, [date, navigate]);

  // 加载指定日期的Journal
  useEffect(() => {
    if (date) {
      console.log('[Journals] Effect triggered, loading journal for date:', date);
      loadDailyJournal(date);
    }
  }, [date]);

  const loadDailyJournal = async (targetDate: string) => {
    console.log('[Journals] loadDailyJournal called with date:', targetDate);
    setLoading(true);
    setError(null);
    try {
      const response = await journalsApi.getDaily(targetDate);
      console.log('[Journals] API response:', response);
      
      if (response.success && response.data) {
        const data = response.data;
        console.log('[Journals] Journal data:', data);
        
        // 确保数据格式正确
        if (!data.id || !data.title) {
          console.error('[Journals] Invalid journal data:', data);
          setError('Invalid journal data received');
          setLoading(false);
          return;
        }
        
        setJournal({
          id: data.id,
          title: data.title,
          slug: data.slug || `journal-${targetDate}`,
          journalDate: data.journalDate || targetDate,
          journalType: data.journalType || 'daily',
          createdAt: data.createdAt || Date.now(),
          updatedAt: data.updatedAt || Date.now(),
        });
        
        setPage({
          id: data.id,
          title: data.title,
          slug: data.slug || `journal-${targetDate}`,
          journalDate: data.journalDate || targetDate,
          journalType: data.journalType || 'daily',
          createdAt: data.createdAt ? new Date(data.createdAt) : new Date(),
          updatedAt: data.updatedAt ? new Date(data.updatedAt) : new Date(),
        });
        
        setBlocks(Array.isArray(data.blocks) ? data.blocks : []);
        console.log('[Journals] State updated successfully');
      } else {
        // API 调用失败
        const errorMsg = response.error || 'Failed to load journal';
        setError(errorMsg);
        console.error('[Journals] Failed to load journal:', errorMsg, response);
      }
    } catch (error) {
      // 网络错误或其他异常
      const errorMsg = error instanceof Error ? error.message : 'Network error';
      setError(errorMsg);
      console.error('[Journals] Exception loading journal:', error);
    } finally {
      setLoading(false);
      console.log('[Journals] Loading completed');
    }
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

  // 如果正在重定向，显示加载状态
  if (!date) {
    return (
      <div className="h-screen flex flex-col bg-white dark:bg-[#0a0c0a] overflow-hidden">
        <ModuleNavBar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-slate-500 dark:text-[#9db8a6]">Redirecting to today's journal...</div>
        </div>
      </div>
    );
  }

  const currentDate = date;

  // 加载状态
  if (loading) {
    return (
      <div className="h-screen flex flex-col bg-white dark:bg-[#0a0c0a] overflow-hidden">
        <ModuleNavBar />
        <JournalHeader date={currentDate} title="Journal" />
        <div className="flex-1 flex overflow-hidden min-h-0">
          <JournalSidebar selectedDate={currentDate} onSelectDate={handleSelectDate} />
          <div className="flex-1 flex items-center justify-center text-slate-500 dark:text-[#9db8a6]">
            <div className="text-center">
              <div className="mb-4">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
              <p className="text-base">Loading journal...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 错误状态
  if (error || !journal || !page) {
    return (
      <div className="h-screen flex flex-col bg-white dark:bg-[#0a0c0a] overflow-hidden">
        <ModuleNavBar />
        <JournalHeader date={currentDate} title="Journal" />
        <div className="flex-1 flex overflow-hidden min-h-0">
          <JournalSidebar selectedDate={currentDate} onSelectDate={handleSelectDate} />
          <div className="flex-1 flex items-center justify-center text-slate-500 dark:text-[#9db8a6]">
            <div className="text-center max-w-md px-6">
              <div className="mb-6">
                <span className="material-symbols-outlined text-6xl text-slate-300 dark:text-[#9db8a6]/30 mb-4 block">
                  error_outline
                </span>
              </div>
              <p className="text-lg mb-2 font-semibold text-slate-900 dark:text-white">无法加载日记</p>
              <p className="text-sm mb-4 text-slate-500 dark:text-[#9db8a6]/70">
                {error?.includes('无法连接到后端服务器') || error === 'Failed to fetch'
                  ? '无法连接到后端服务器。请确保服务器正在端口 3001 上运行。'
                  : error || '请检查后端服务器是否在端口 3001 上运行'}
              </p>
              {(error?.includes('无法连接到后端服务器') || error === 'Failed to fetch') && (
                <div className="mb-6 p-4 bg-slate-50 dark:bg-[#111813] rounded-lg border border-slate-200 dark:border-[#29382e]">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">To start the backend server:</p>
                  <code className="block text-xs text-slate-600 dark:text-[#9db8a6] font-mono bg-slate-100 dark:bg-[#0a0c0a] p-2 rounded">
                    cd packages/sync-server<br />
                    npm run dev
                  </code>
                </div>
              )}
              <div className="flex items-center gap-3 justify-center">
                <button
                  onClick={() => loadDailyJournal(currentDate)}
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity text-sm font-medium"
                >
                  Retry
                </button>
                <Link
                  to="/"
                  className="px-4 py-2 bg-slate-100 dark:bg-[#111813] text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-[#1a1f1a] transition-colors text-sm font-medium"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 正常渲染
  try {
    return (
      <div className="h-screen flex flex-col bg-white dark:bg-[#0a0c0a] overflow-hidden">
        <ModuleNavBar />
        <JournalHeader date={currentDate} title={journal.title} />
        <div className="flex-1 flex overflow-hidden min-h-0">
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
  } catch (renderError) {
    console.error('[Journals] Render error:', renderError);
    return (
      <div className="h-screen flex flex-col bg-white dark:bg-[#0a0c0a] overflow-hidden">
        <ModuleNavBar />
        <JournalHeader date={currentDate} title="Journal" />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-red-500 mb-4">Render error occurred</p>
            <Link
              to="/"
              className="px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity text-sm font-medium"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }
}
