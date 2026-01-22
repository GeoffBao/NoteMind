import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ModuleNavBar from '@/components/ModuleNavBar';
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
  const [filter, setFilter] = useState<'all' | 'voice' | 'books'>('all');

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
    try {
      const response = await libraryApi.getContent({ status, limit: 50 });
      if (response.success && response.data) {
        setContentCards(response.data as ContentCard[]);
        if (response.data.length > 0 && !selectedCard) {
          setSelectedCard(response.data[0] as ContentCard);
        }
      } else {
        // Mock data for development
        const mockCards: ContentCard[] = [
          {
            id: '1',
            sourceId: 'source-1',
            title: 'The Psychology of Money',
            excerpt: 'Wealth is what you don\'t see. Spending money to show people how much money you have is the fastest way to have less money.',
            imageUrl: '',
            sourceType: 'book',
            readTime: 5,
            status: 'inbox',
            createdAt: Date.now() - 3600000,
            updatedAt: Date.now() - 3600000,
          },
          {
            id: '2',
            sourceId: 'source-2',
            title: 'Building a Second Brain',
            excerpt: 'Your brain is for having ideas, not storing them. Externalize your thinking to free up mental space.',
            imageUrl: '',
            sourceType: 'article',
            readTime: 8,
            status: 'inbox',
            createdAt: Date.now() - 7200000,
            updatedAt: Date.now() - 7200000,
          },
        ];
        setContentCards(mockCards);
        if (!selectedCard && mockCards.length > 0) {
          setSelectedCard(mockCards[0]);
        }
      }
    } catch (error) {
      console.error('Failed to load content:', error);
    }
    setLoading(false);
  };

  const loadArticle = async (sourceId: string) => {
    try {
      const response = await readerApi.getArticle(sourceId);
      if (response.success && response.data) {
        setArticle(response.data as Article);
      } else {
        // Mock article data
        const mockArticle: Article = {
          id: sourceId,
          sourceId,
          title: 'The Psychology of Money',
          author: 'Morgan Housel',
          date: new Date().toLocaleDateString(),
          content: `
            <p>Wealth is what you don't see. Spending money to show people how much money you have is the fastest way to have less money.</p>
            <p>When most people say they want to be a millionaire, what they really mean is "I want to spend a million dollars." And that is literally the opposite of being a millionaire.</p>
            <p>Building wealth has little to do with your income or investment returns, and lots to do with your savings rate. And your savings rate is determined by your expectations and your ability to live below your means.</p>
          `,
          highlights: [
            {
              id: 'h1',
              text: 'Wealth is what you don\'t see. Spending money to show people how much money you have is the fastest way to have less money.',
              position: 0,
            },
          ],
          url: '#',
          readTime: 5,
          sourceType: 'book',
        };
        setArticle(mockArticle);
      }
    } catch (error) {
      console.error('Failed to load article:', error);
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

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(hours / 24);
    
    if (days === 0) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    } else if (days === 1) {
      return 'Yesterday';
    } else {
      return `${days} days ago`;
    }
  };

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark text-gray-900 dark:text-white transition-colors duration-200">
      <ModuleNavBar />
      <div className="flex flex-1 min-h-0 w-full">
      {/* Sidebar Navigation - YouMind style, no harsh lines */}
      <aside className="w-64 flex-shrink-0 bg-gray-50/50 dark:bg-gray-900/50 flex flex-col h-full overflow-hidden">
        <div className="flex flex-col gap-6 flex-1 overflow-y-auto min-h-0 p-4">
          <div className="flex flex-col px-3 flex-shrink-0">
            <Link to="/" className="flex items-center gap-2 mb-1 hover:opacity-80 transition-opacity cursor-pointer">
              <div className="size-6 bg-primary rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-sm">edit_note</span>
              </div>
              <h1 className="text-xl font-bold font-display tracking-tight">NoteMind</h1>
            </Link>
            <p className="text-accent-dark text-xs font-normal">Last synced: 2 mins ago</p>
          </div>
          <nav className="flex flex-col gap-1">
            <button
              onClick={() => setStatus('inbox')}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                status === 'inbox'
                  ? 'bg-primary/10 dark:bg-secondary-dark text-primary dark:text-white'
                  : 'hover:bg-secondary-dark/10 dark:hover:bg-secondary-dark/50'
              }`}
            >
              <span className="material-symbols-outlined text-gray-600 dark:text-white">schedule</span>
              <p className="text-sm font-medium">Recent</p>
            </button>
            <button className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary-dark/10 dark:hover:bg-secondary-dark/50 transition-colors">
              <span className="material-symbols-outlined text-gray-600 dark:text-white">mic</span>
              <p className="text-sm font-medium">Voice Notes</p>
            </button>
            <button
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 dark:bg-secondary-dark text-primary dark:text-white"
            >
              <span className="material-symbols-outlined fill-icon">auto_stories</span>
              <p className="text-sm font-medium">Reading List</p>
            </button>
            <button className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary-dark/10 dark:hover:bg-secondary-dark/50 transition-colors">
              <span className="material-symbols-outlined text-gray-600 dark:text-white">stylus_note</span>
              <p className="text-sm font-medium">Highlights</p>
            </button>
            <button className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary-dark/10 dark:hover:bg-secondary-dark/50 transition-colors">
              <span className="material-symbols-outlined text-gray-600 dark:text-white">sell</span>
              <p className="text-sm font-medium">Tags</p>
            </button>
          </nav>
        </div>
        <div className="flex flex-col gap-4 flex-shrink-0 p-4 pt-0 mt-auto">
          <Button className="flex items-center justify-center gap-2 w-full py-2.5 bg-primary text-white rounded-lg font-bold text-sm tracking-wide shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-sm">add_circle</span>
            <span>New Capture</span>
          </Button>
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-secondary-dark flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-slate-300" />
            </div>
            <div className="flex flex-col">
              <p className="text-xs font-bold">Alex Chen</p>
              <p className="text-[10px] text-accent-dark uppercase tracking-wider">Pro Plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-background-dark">
        {/* Top Header - no border, use spacing */}
        <header className="h-16 flex items-center justify-between px-6 gap-4 bg-background-light dark:bg-background-dark">
          <div className="flex-1 max-w-2xl">
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-accent-dark">search</span>
              <Input
                className="w-full bg-secondary-dark/10 dark:bg-secondary-dark border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-primary/50 text-gray-900 dark:text-white placeholder:text-accent-dark"
                placeholder="Search voice notes, highlights, or tags..."
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg hover:bg-secondary-dark/20 text-gray-600 dark:text-white">
              <span className="material-symbols-outlined">sync</span>
            </button>
            <button className="p-2 rounded-lg hover:bg-secondary-dark/20 text-gray-600 dark:text-white">
              <span className="material-symbols-outlined">settings</span>
            </button>
          </div>
        </header>

        {/* Content Split View */}
        <div className="flex-1 flex overflow-hidden">
          {/* Content Feed (Middle Pane) */}
          <section className="w-80 border-r border-secondary-dark/30 flex flex-col bg-background-light/50 dark:bg-background-dark/50">
            <div className="p-4 border-b border-secondary-dark/10">
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                <button
                  onClick={() => setFilter('all')}
                  className={`flex h-7 shrink-0 items-center justify-center gap-1 rounded-full px-3 text-xs font-medium transition-colors ${
                    filter === 'all'
                      ? 'bg-primary text-white'
                      : 'bg-secondary-dark/10 dark:bg-secondary-dark text-gray-700 dark:text-white'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('voice')}
                  className={`flex h-7 shrink-0 items-center justify-center gap-1 rounded-full px-3 text-xs font-medium transition-colors ${
                    filter === 'voice'
                      ? 'bg-primary text-white'
                      : 'bg-secondary-dark/10 dark:bg-secondary-dark text-gray-700 dark:text-white'
                  }`}
                >
                  Voice
                </button>
                <button
                  onClick={() => setFilter('books')}
                  className={`flex h-7 shrink-0 items-center justify-center gap-1 rounded-full px-3 text-xs font-medium transition-colors ${
                    filter === 'books'
                      ? 'bg-primary text-white'
                      : 'bg-secondary-dark/10 dark:bg-secondary-dark text-gray-700 dark:text-white'
                  }`}
                >
                  Books
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {loading ? (
                <div className="text-center text-accent-dark">Loading...</div>
              ) : (
                contentCards.map((card) => (
                  <div
                    key={card.id}
                    onClick={() => setSelectedCard(card)}
                    className={`p-4 rounded-xl cursor-pointer transition-colors ${
                      selectedCard?.id === card.id
                        ? 'bg-white dark:bg-secondary-dark border-l-4 border-primary shadow-sm'
                        : 'hover:bg-white dark:hover:bg-secondary-dark/40 border border-transparent'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                        {card.sourceType === 'medium' ? 'Web Clipping' : card.sourceType === 'substack' ? 'Article' : 'Book Quote'}
                      </span>
                      <span className="text-[10px] text-accent-dark">{formatTime(card.createdAt)}</span>
                    </div>
                    <h3 className="font-bold text-sm leading-snug mb-2 font-display">{card.title}</h3>
                    <p className="text-xs text-accent-dark line-clamp-2 italic">{card.excerpt}</p>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Reading Pane (Right Pane) */}
          <section className="flex-1 overflow-y-auto bg-white dark:bg-background-dark/30">
            {article ? (
              <div className="max-w-2xl mx-auto px-12 py-16">
                {/* Breadcrumbs */}
                <div className="flex items-center gap-2 text-xs font-medium text-accent-dark mb-8">
                  <a className="hover:text-primary" href="#">Reading List</a>
                  <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                  <span className="text-gray-900 dark:text-white">{article.title}</span>
                </div>

                {/* Content Title */}
                <h2 className="text-4xl font-bold font-display leading-tight mb-4">{article.title}</h2>
                <div className="flex items-center gap-4 mb-10 pb-6 border-b border-secondary-dark/10">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-sm">link</span>
                    <span className="text-xs text-accent-dark font-medium">Source: {article.sourceType}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-accent-dark text-sm">event</span>
                    <span className="text-xs text-accent-dark font-medium">Saved on {article.date}</span>
                  </div>
                </div>

                {/* Reading Content */}
                <div className="prose dark:prose-invert max-w-none text-lg leading-relaxed font-display text-gray-800 dark:text-gray-200">
                  {article.highlights.length > 0 && (
                    <div className="my-8 p-6 bg-primary/10 border-l-4 border-primary rounded-r-lg relative group">
                      <div className="absolute -left-10 top-2 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-2">
                        <button className="size-6 rounded-full bg-primary text-white flex items-center justify-center">
                          <span className="material-symbols-outlined text-xs">edit</span>
                        </button>
                        <button className="size-6 rounded-full bg-secondary-dark text-white flex items-center justify-center">
                          <span className="material-symbols-outlined text-xs">share</span>
                        </button>
                      </div>
                      <p className="italic text-xl leading-normal text-gray-900 dark:text-white">
                        "{article.highlights[0].text}"
                      </p>
                    </div>
                  )}
                  <div
                    dangerouslySetInnerHTML={{
                      __html: article.content
                        .replace(/\n\n/g, '</p><p class="mb-6">')
                        .replace(/^/, '<p class="mb-6">')
                        .replace(/$/, '</p>')
                        .replace(/## (.*)/g, '<h2 class="text-2xl font-bold mt-8 mb-4">$1</h2>'),
                    }}
                  />
                </div>

                {/* Footer Action Bar */}
                <div className="mt-20 flex items-center justify-center gap-4">
                  <Button className="flex items-center gap-2 px-6 py-3 rounded-full bg-secondary-dark text-white text-sm font-bold hover:bg-secondary-dark/80 transition-all">
                    <span className="material-symbols-outlined text-sm">edit</span>
                    Annotate
                  </Button>
                  <Button
                    onClick={handleExportToJournal}
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white text-sm font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20"
                  >
                    <span className="material-symbols-outlined text-sm">ios_share</span>
                    Export Highlight
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-accent-dark">
                <p>选择一个内容开始阅读</p>
              </div>
            )}
          </section>
        </div>
      </main>
      </div>
    </div>
  );
}
