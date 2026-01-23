/**
 * Journal · Heptabase-style daily notes + Logseq-style vertical timeline
 * 上下滑动看时间线日期与当日 note 内容；支持 quick capture、关联 Source/Highlight。
 */
import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams, useSearchParams, Link } from 'react-router-dom';
import ModuleNavBar from '@/components/ModuleNavBar';
import { journalsApi } from '@/services/api';
import JournalTimelineSection from '@/components/journal/JournalTimelineSection';
import JournalSidebar from '@/components/journals/JournalSidebar';
import JournalHeader from '@/components/journals/JournalHeader';
import LogseqContent from '@/components/logseq/LogseqContent';
import { Block, Page } from '@notemind/shared';

type TimelineEntry = { date: string; journal: any };

export default function Journal() {
  const navigate = useNavigate();
  const { date: routeDate } = useParams<{ date?: string }>();
  const [searchParams] = useSearchParams();
  const dateFromQuery = searchParams.get('date');
  const isDailyView = Boolean(routeDate);
  const targetDate = routeDate || dateFromQuery || new Date().toISOString().split('T')[0];

  const [timeline, setTimeline] = useState<TimelineEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Single-day editor state (when /journal/daily/:date)
  const [journal, setJournal] = useState<any | null>(null);
  const [page, setPage] = useState<Page | null>(null);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [dailyLoading, setDailyLoading] = useState(false);
  const todayRef = useRef<HTMLDivElement>(null);

  const today = new Date().toISOString().split('T')[0];

  // Fetch timeline (last 30 days → today)
  useEffect(() => {
    if (isDailyView) return;

    let cancelled = false;
    setLoading(true);
    setError(null);

    const end = today;
    const d = new Date(today);
    d.setDate(d.getDate() - 30);
    const start = d.toISOString().split('T')[0];

    journalsApi.getTimeline({ startDate: start, endDate: end, limit: 60 }).then((res) => {
      if (cancelled) return;
      setLoading(false);
      if (res.success && res.data) {
        setTimeline(res.data as TimelineEntry[]);
      } else {
        setTimeline([]);
        setError(res.error || 'Failed to load timeline');
      }
    });

    return () => { cancelled = true; };
  }, [isDailyView, today]);

  // Fetch single-day journal when in daily view
  useEffect(() => {
    if (!isDailyView || !routeDate) return;

    let cancelled = false;
    setDailyLoading(true);

    journalsApi.getDaily(routeDate).then((res) => {
      if (cancelled) return;
      setDailyLoading(false);
      if (res.success && res.data) {
        const d = res.data;
        setJournal(d);
        setPage({
          id: d.id,
          title: d.title,
          slug: d.slug || `journal-${routeDate}`,
          journalDate: d.journalDate,
          journalType: d.journalType || 'daily',
          createdAt: new Date(d.createdAt),
          updatedAt: new Date(d.updatedAt),
        });
        setBlocks(Array.isArray(d.blocks) ? d.blocks : []);
      } else {
        setJournal(null);
        setPage(null);
        setBlocks([]);
      }
    });

    return () => { cancelled = true; };
  }, [isDailyView, routeDate]);

  const handleSelectDate = (date: string) => {
    navigate(`/journal/daily/${date}`);
  };

  const handleUpdatePage = async (pageId: string, updates: Partial<Page>) => {
    if (!page) return;
    const res = await journalsApi.update(pageId, updates);
    if (res.success && res.data) setPage({ ...page, ...updates });
  };

  const handleCreateBlock = async (pageId: string, parentId?: string | null) => {
    const newBlock: Block = {
      id: `block-${Date.now()}`,
      content: '',
      type: 'paragraph',
      parentId: parentId ?? null,
      pageId,
      order: blocks.length,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setBlocks([...blocks, newBlock]);
  };

  const handleUpdateBlock = async (blockId: string, updates: Partial<Block>) => {
    setBlocks(
      blocks.map((b) =>
        b.id === blockId ? { ...b, ...updates, updatedAt: new Date() } : b
      )
    );
  };

  const handleDeleteBlock = async (blockId: string) => {
    setBlocks(blocks.filter((b) => b.id !== blockId));
  };

  const scrollToToday = () => {
    if (todayRef.current) {
      todayRef.current.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/journal/daily/${today}`);
    }
  };

  // —— Single-day editor (Heptabase-style daily note) ——
  if (isDailyView) {
    if (dailyLoading && !journal) {
      return (
        <div className="h-screen flex flex-col bg-white dark:bg-[#0a0c0a] overflow-hidden">
          <ModuleNavBar />
          <JournalHeader date={targetDate} title="Journal" />
          <div className="flex-1 flex items-center justify-center text-slate-500 dark:text-[#9db8a6]">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        </div>
      );
    }

    if (!journal || !page) {
      return (
        <div className="h-screen flex flex-col bg-white dark:bg-[#0a0c0a] overflow-hidden">
          <ModuleNavBar />
          <JournalHeader date={targetDate} title="Journal" />
          <div className="flex-1 flex items-center justify-center text-slate-500 dark:text-[#9db8a6]">
            <p>无法加载当日日记</p>
            <button
              className="mt-4 px-4 py-2 bg-primary text-white rounded-lg"
              onClick={() => navigate(`/journal/daily/${targetDate}`)}
            >
              重试
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="h-screen flex flex-col bg-white dark:bg-[#0a0c0a] overflow-hidden">
        <ModuleNavBar />
        <JournalHeader date={targetDate} title={journal.title} />
        <div className="flex-1 flex overflow-hidden min-h-0">
          <JournalSidebar selectedDate={targetDate} onSelectDate={handleSelectDate} />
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

  // —— Timeline view (Logseq-style vertical scroll) ——
  return (
    <div className="h-screen flex flex-col bg-white dark:bg-[#0a0c0a] overflow-hidden">
      <ModuleNavBar />
      <header className="h-14 flex-shrink-0 flex items-center justify-between px-6 bg-white/80 dark:bg-[#0a0c0a]/80 backdrop-blur-md border-b border-slate-200/50 dark:border-[#29382e]/50">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80">
            <div className="size-6 bg-primary rounded flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-xs">edit_note</span>
            </div>
            <span className="text-sm font-bold text-slate-900 dark:text-white">NoteMind</span>
          </Link>
          <span className="text-slate-400 dark:text-[#9db8a6]">/</span>
          <span className="text-sm font-semibold text-slate-900 dark:text-white">Journal</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={scrollToToday}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 dark:bg-primary/20 text-primary text-sm font-medium hover:bg-primary/20 dark:hover:bg-primary/30"
          >
            <span className="material-symbols-outlined text-lg">calendar_today</span>
            Today
          </button>
          <Link
            to={`/journal/daily/${today}`}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary text-white text-sm font-medium hover:opacity-90"
          >
            <span className="material-symbols-outlined text-lg">add</span>
            Quick capture
          </Link>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto min-h-0">
        <div className="max-w-2xl mx-auto py-8 px-6">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            </div>
          ) : error ? (
            <div className="text-center py-20 text-slate-500 dark:text-[#9db8a6]">
              <p>{error}</p>
            </div>
          ) : timeline.length === 0 ? (
            <div className="text-center py-20 text-slate-500 dark:text-[#9db8a6]">
              <p className="mb-4">暂无日记条目</p>
              <Link
                to={`/journal/daily/${today}`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium"
              >
                <span className="material-symbols-outlined">add</span>
                添加今日日记
              </Link>
            </div>
          ) : (
            timeline.map(({ date, journal: j }) => (
              <div
                key={date}
                ref={date === today ? todayRef : undefined}
              >
                <JournalTimelineSection
                  date={date}
                  journalId={j.id}
                  title={j.title}
                  blocks={j.blocks || []}
                  isToday={date === today}
                />
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
