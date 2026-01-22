import { useState, useEffect } from 'react';
import { libraryApi, readerApi } from '@/services/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface ContentCard {
  id: string;
  sourceId: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  sourceType: string;
  readTime: number;
  status: 'inbox' | 'later' | 'archive';
  createdAt: number;
  updatedAt: number;
}

interface Article {
  id: string;
  sourceId: string;
  title: string;
  author: string;
  date: string;
  content: string;
  highlights: Array<{ id: string; text: string; position: number }>;
  url: string;
  readTime: number;
  sourceType: string;
}

interface AISummary {
  id: string;
  sourceId: string;
  summaryText: string;
  model: string;
  createdAt: number;
}

export default function Library() {
  const [contentCards, setContentCards] = useState<ContentCard[]>([]);
  const [selectedCard, setSelectedCard] = useState<ContentCard | null>(null);
  const [article, setArticle] = useState<Article | null>(null);
  const [summary, setSummary] = useState<AISummary | null>(null);
  const [status, setStatus] = useState<'inbox' | 'later' | 'archive'>('inbox');
  const [loading, setLoading] = useState(false);

  // 加载内容列表
  useEffect(() => {
    loadContent();
  }, [status]);

  // 加载文章详情
  useEffect(() => {
    if (selectedCard) {
      loadArticle(selectedCard.sourceId);
      loadSummary(selectedCard.sourceId);
    }
  }, [selectedCard]);

  const loadContent = async () => {
    setLoading(true);
    const response = await libraryApi.getContent({ status, limit: 50 });
    if (response.success && response.data) {
      setContentCards(response.data as ContentCard[]);
      if (response.data.length > 0 && !selectedCard) {
        setSelectedCard(response.data[0] as ContentCard);
      }
    }
    setLoading(false);
  };

  const loadArticle = async (sourceId: string) => {
    const response = await readerApi.getArticle(sourceId);
    if (response.success && response.data) {
      setArticle(response.data as Article);
    }
  };

  const loadSummary = async (sourceId: string) => {
    const response = await readerApi.getSummary(sourceId);
    if (response.success && response.data) {
      setSummary(response.data as AISummary);
    }
  };

  const handleExportToJournal = async () => {
    if (!selectedCard) return;
    const response = await readerApi.exportToJournal(selectedCard.sourceId, {
      includeHighlights: true,
      includeSummary: true,
    });
    if (response.success) {
      alert('已导出到Journal');
    }
  };

  const handleStatusChange = async (cardId: string, newStatus: 'inbox' | 'later' | 'archive') => {
    const response = await libraryApi.updateContentStatus(cardId, newStatus);
    if (response.success) {
      loadContent();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[#f6f6f8] dark:bg-[#101622] overflow-hidden">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-6 py-3 bg-white dark:bg-[#101622] h-16 shrink-0 z-20">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <span className="material-symbols-outlined !text-xl">auto_stories</span>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-tight">NoteMind</h2>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a className="text-primary text-sm font-semibold" href="#">Library</a>
            <a className="text-slate-500 dark:text-slate-400 text-sm font-medium hover:text-primary transition-colors" href="/logseq">Journal</a>
            <a className="text-slate-500 dark:text-slate-400 text-sm font-medium hover:text-primary transition-colors" href="/graph">Graph</a>
          </nav>
        </div>
        <div className="flex items-center gap-4 flex-1 justify-end max-w-2xl">
          <div className="relative w-full max-w-sm">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 !text-lg">search</span>
            <Input
              className="w-full h-10 pl-10 pr-4 rounded-lg bg-slate-100 dark:bg-slate-800 border-none text-sm focus:ring-2 focus:ring-primary/50"
              placeholder="Search knowledge..."
            />
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2">
            <span className="material-symbols-outlined !text-lg">bolt</span>
            <span>Upgrade</span>
          </Button>
          <div className="h-8 w-8 rounded-full bg-slate-300 dark:bg-slate-700 border border-slate-200 dark:border-slate-700" />
        </div>
      </header>

      <div className="flex h-[calc(100vh-64px)] overflow-hidden">
        {/* Column 1: SideNavBar */}
        <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101622] flex flex-col justify-between p-4 shrink-0">
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="px-3 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Workspace</h3>
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => setStatus('inbox')}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg ${
                    status === 'inbox' ? 'bg-primary/10 text-primary' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="material-symbols-outlined !text-xl">inbox</span>
                  <p className="text-sm font-semibold">In-box</p>
                </button>
                <button
                  onClick={() => setStatus('later')}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg ${
                    status === 'later' ? 'bg-primary/10 text-primary' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="material-symbols-outlined !text-xl">schedule</span>
                  <p className="text-sm font-medium">Later</p>
                </button>
                <button
                  onClick={() => setStatus('archive')}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg ${
                    status === 'archive' ? 'bg-primary/10 text-primary' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="material-symbols-outlined !text-xl">archive</span>
                  <p className="text-sm font-medium">Archive</p>
                </button>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between px-3 mb-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">RSS Feeds</h3>
                <span className="material-symbols-outlined !text-sm cursor-pointer hover:text-primary transition-colors">add_circle</span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer">
                  <span className="material-symbols-outlined !text-lg text-orange-500">rss_feed</span>
                  <p className="text-sm font-medium truncate">The Verge</p>
                </div>
                <div className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer">
                  <span className="material-symbols-outlined !text-lg text-green-500">rss_feed</span>
                  <p className="text-sm font-medium truncate">Medium Tech</p>
                </div>
                <div className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer">
                  <span className="material-symbols-outlined !text-lg text-blue-500">rss_feed</span>
                  <p className="text-sm font-medium truncate">Substack Focus</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 px-3 py-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer transition-colors">
              <span className="material-symbols-outlined !text-xl">settings</span>
              <p className="text-sm font-medium">Settings</p>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer transition-colors">
              <span className="material-symbols-outlined !text-xl">help</span>
              <p className="text-sm font-medium">Help Center</p>
            </div>
          </div>
        </aside>

        {/* Column 2: Article Feed */}
        <main className="w-96 border-r border-slate-200 dark:border-slate-800 flex flex-col bg-slate-50/50 dark:bg-[#101622]/50 shrink-0">
          <div className="p-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101622]">
            <h2 className="text-lg font-bold">Recent Content</h2>
            <span className="material-symbols-outlined !text-xl text-slate-400">filter_list</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {loading ? (
              <div className="text-center text-slate-500">Loading...</div>
            ) : (
              contentCards.map((card) => (
                <div
                  key={card.id}
                  onClick={() => setSelectedCard(card)}
                  className={`group bg-white dark:bg-slate-800/50 p-3 rounded-xl border transition-all cursor-pointer ${
                    selectedCard?.id === card.id ? 'border-primary/40 shadow-sm' : 'border-transparent hover:border-slate-200 dark:hover:border-slate-700'
                  }`}
                >
                  <div
                    className="aspect-video w-full rounded-lg bg-cover bg-center mb-3"
                    style={{ backgroundImage: `url(${card.imageUrl})` }}
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-1">
                      {selectedCard?.id === card.id && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-1.5 py-0.5 rounded">Selected</span>
                      )}
                      <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                        {card.sourceType} • {card.readTime} min read
                      </span>
                    </div>
                    <h3 className="text-sm font-bold leading-snug">{card.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{card.excerpt}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </main>

        {/* Column 3: Reader View */}
        <section className="flex-1 flex flex-col bg-white dark:bg-[#0c111d] relative overflow-hidden">
          {article ? (
            <>
              {/* Reader Toolbar */}
              <div className="h-14 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-6 shrink-0 z-10 bg-white/80 dark:bg-[#101622]/80 backdrop-blur-md">
                <div className="flex items-center gap-1">
                  <button className="p-2 text-slate-500 hover:text-primary rounded-lg transition-colors">
                    <span className="material-symbols-outlined !text-xl">text_increase</span>
                  </button>
                  <button className="p-2 text-slate-500 hover:text-primary rounded-lg transition-colors">
                    <span className="material-symbols-outlined !text-xl">format_size</span>
                  </button>
                  <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mx-1" />
                  <button className="p-2 text-slate-500 hover:text-primary rounded-lg transition-colors">
                    <span className="material-symbols-outlined !text-xl">light_mode</span>
                  </button>
                  <button className="p-2 text-slate-500 hover:text-primary rounded-lg transition-colors">
                    <span className="material-symbols-outlined !text-xl">share</span>
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    onClick={handleExportToJournal}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform"
                  >
                    <span className="material-symbols-outlined !text-lg">edit_note</span>
                    <span>Export to Journal</span>
                  </Button>
                </div>
              </div>

              {/* Content Container */}
              <div className="flex-1 overflow-y-auto px-10 pb-20">
                <article className="max-w-2xl mx-auto py-12">
                  {/* AI Summary Card */}
                  {summary && (
                    <div className="mb-12 p-6 rounded-2xl bg-slate-100/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 backdrop-blur-sm relative">
                      <div className="flex items-center gap-2 mb-4 text-primary">
                        <span className="material-symbols-outlined !text-xl">smart_toy</span>
                        <span className="text-xs font-bold uppercase tracking-widest">AI Summary</span>
                      </div>
                      <ul className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {summary.summaryText.split('\n').map((line, i) => (
                          <li key={i} className="flex gap-3">
                            <span className="text-primary mt-1">•</span>
                            <span>{line.replace(/^•\s*/, '')}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Article Body */}
                  <header className="mb-10">
                    <h1 className="text-4xl font-bold leading-tight mb-4">{article.title}</h1>
                    <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-sm">
                      <span>By {article.author}</span>
                      <span>•</span>
                      <span>{article.date}</span>
                    </div>
                  </header>
                  <div
                    className="space-y-6 text-lg leading-relaxed text-slate-700 dark:text-slate-300 tracking-tight"
                    dangerouslySetInnerHTML={{
                      __html: article.content
                        .replace(/(Tools for Thought|Agents of Thought)/g, '<span class="highlight-yellow">$1</span>')
                        .replace(/\n\n/g, '</p><p>')
                        .replace(/^/, '<p>')
                        .replace(/$/, '</p>')
                        .replace(/## (.*)/g, '<h2 class="text-2xl font-bold text-slate-900 dark:text-white pt-4">$1</h2>'),
                    }}
                  />
                </article>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-slate-500">
              <p>选择一个内容开始阅读</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
