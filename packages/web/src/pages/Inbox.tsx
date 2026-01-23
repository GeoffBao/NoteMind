/**
 * Inbox · 收件箱
 * Reference: https://app.getrecall.ai/items Home — main content only.
 * Top bar: search, Add Content, List, Order by. Date-grouped cards (thumbnail, title, source, pill).
 */
import { useState, useEffect, useCallback } from 'react';
import ModuleNavBar from '@/components/ModuleNavBar';
import { libraryApi } from '@/services/api';
import { cn } from '@/lib/utils';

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

function sourceLabel(st: string): string {
  const m: Record<string, string> = {
    medium: 'medium.com',
    substack: 'substack.com',
    the_verge: 'theverge.com',
    youtube: 'youtube.com',
    article: 'Article',
    video: 'Video',
    book: 'Book',
  };
  return m[st] || st;
}

function pillLabel(st: string): string {
  const m: Record<string, string> = {
    medium: 'Article',
    substack: 'Article',
    the_verge: 'Article',
    youtube: 'Entertainment',
    article: 'Article',
    video: 'Entertainment',
    book: 'Book',
  };
  return m[st] || 'Article';
}

function formatDateHeader(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function groupByDate(items: ContentCard[]): Map<string, ContentCard[]> {
  const map = new Map<string, ContentCard[]>();
  for (const it of items) {
    const key = formatDateHeader(it.createdAt);
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(it);
  }
  return map;
}

export default function Inbox() {
  const [items, setItems] = useState<ContentCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<'inbox' | 'archive'>('inbox');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');
  const [addOpen, setAddOpen] = useState(false);
  const [addUrl, setAddUrl] = useState('');
  const [addTitle, setAddTitle] = useState('');
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    const res = await libraryApi.getContent({
      status,
      limit: 100,
    });
    setLoading(false);
    if (res.success && res.data) setItems((res.data as ContentCard[]));
    else setItems([]);
  }, [status]);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = search.trim()
    ? items.filter(
        (it) =>
          it.title.toLowerCase().includes(search.toLowerCase()) ||
          (it.excerpt && it.excerpt.toLowerCase().includes(search.toLowerCase()))
      )
    : items;
  const grouped = groupByDate(filtered);

  const handleAdd = async () => {
    const url = addUrl.trim();
    if (!url) {
      setAddError('Please enter a URL');
      return;
    }
    setAddError('');
    setAdding(true);
    try {
      const res = await libraryApi.addContent({ url, title: addTitle.trim() || undefined });
      if (res.success) {
        setAddOpen(false);
        setAddUrl('');
        setAddTitle('');
        load();
      } else {
        setAddError((res as { error?: string }).error ?? 'Failed to add');
      }
    } catch (e) {
      setAddError(e instanceof Error ? e.message : 'Failed to add');
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-[#111113] text-white">
      <ModuleNavBar />
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
        {/* Top bar — Recall Home style */}
        <header className="flex-shrink-0 flex flex-wrap items-center gap-3 px-4 py-3 border-b border-white/10 bg-[#111113]">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/40 text-lg">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full pl-10 pr-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-white/20"
            />
          </div>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-medium transition-colors"
            onClick={() => setAddOpen(true)}
          >
            <span className="material-symbols-outlined text-lg">add</span>
            Add Content
          </button>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                'p-2 rounded-lg transition-colors',
                viewMode === 'list' ? 'bg-white/10 text-white' : 'text-white/50 hover:text-white hover:bg-white/5'
              )}
              title="List"
            >
              <span className="material-symbols-outlined text-lg">list</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                'p-2 rounded-lg transition-colors',
                viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-white/50 hover:text-white hover:bg-white/5'
              )}
              title="Grid"
            >
              <span className="material-symbols-outlined text-lg">grid_view</span>
            </button>
          </div>
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <span>Order by</span>
            <span className="material-symbols-outlined text-lg">expand_more</span>
          </div>
        </header>

        {/* Tabs: Research / Archive */}
        <div className="flex-shrink-0 flex gap-1 px-4 py-2 border-b border-white/5">
          <button
            onClick={() => setStatus('inbox')}
            className={cn(
              'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
              status === 'inbox' ? 'bg-blue-600 text-white' : 'text-white/60 hover:bg-white/10 hover:text-white'
            )}
          >
            Research
          </button>
          <button
            onClick={() => setStatus('archive')}
            className={cn(
              'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
              status === 'archive' ? 'bg-blue-600 text-white' : 'text-white/60 hover:bg-white/10 hover:text-white'
            )}
          >
            Archive
          </button>
        </div>

        {/* Date-grouped cards */}
        <main className="flex-1 overflow-y-auto min-h-0 p-6">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            </div>
          ) : grouped.size === 0 ? (
            <div className="text-center py-20 text-white/50 text-sm">
              No items yet. Use <strong>Add Content</strong> or save via browser extension.
            </div>
          ) : (
            <div className="space-y-8">
              {[...grouped.entries()].map(([dateLabel, list]) => (
                <section key={dateLabel}>
                  <h2 className="text-sm font-semibold text-white/60 mb-4">{dateLabel}</h2>
                  <div
                    className={cn(
                      'gap-4',
                      viewMode === 'grid'
                        ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                        : 'flex flex-col gap-3'
                    )}
                  >
                    {list.map((it) => (
                      <div
                        key={it.id}
                        className={cn(
                          'rounded-xl overflow-hidden border border-white/10 bg-white/[0.04] hover:bg-white/[0.07] hover:border-white/20 transition-all cursor-pointer',
                          viewMode === 'grid' ? '' : 'flex gap-4'
                        )}
                      >
                        {it.imageUrl ? (
                          <div
                            className={cn(
                              'bg-white/10 bg-cover bg-center shrink-0',
                              viewMode === 'grid' ? 'aspect-video w-full' : 'w-32 aspect-video'
                            )}
                            style={{ backgroundImage: `url(${it.imageUrl})` }}
                          />
                        ) : (
                          <div
                            className={cn(
                              'bg-white/5 flex items-center justify-center shrink-0',
                              viewMode === 'grid' ? 'aspect-video w-full' : 'w-32 aspect-video'
                            )}
                          >
                            <span className="material-symbols-outlined text-white/20 text-3xl">link</span>
                          </div>
                        )}
                        <div className="p-3 flex flex-col min-w-0 flex-1">
                          <h3 className="font-medium text-white truncate">{it.title || 'Untitled'}</h3>
                          <p className="text-xs text-white/50 mt-0.5">{sourceLabel(it.sourceType)}</p>
                          <span className="mt-2 inline-flex w-fit px-2 py-0.5 rounded-md bg-white/10 text-white/80 text-xs">
                            {pillLabel(it.sourceType)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Add Content modal */}
      {addOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => !adding && setAddOpen(false)}>
          <div
            className="w-full max-w-md rounded-xl border border-white/10 bg-[#1a1a1d] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-white mb-4">Add Content</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-white/60 mb-1">URL *</label>
                <input
                  type="url"
                  value={addUrl}
                  onChange={(e) => setAddUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 text-sm focus:outline-none focus:ring-1 focus:ring-white/20"
                  disabled={adding}
                />
              </div>
              <div>
                <label className="block text-sm text-white/60 mb-1">Title (optional)</label>
                <input
                  type="text"
                  value={addTitle}
                  onChange={(e) => setAddTitle(e.target.value)}
                  placeholder="Leave empty to use domain"
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 text-sm focus:outline-none focus:ring-1 focus:ring-white/20"
                  disabled={adding}
                />
              </div>
              {addError && <p className="text-sm text-red-400">{addError}</p>}
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                className="px-4 py-2 rounded-lg border border-white/20 text-white/80 hover:bg-white/10 text-sm"
                onClick={() => !adding && setAddOpen(false)}
                disabled={adding}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium disabled:opacity-50"
                onClick={handleAdd}
                disabled={adding}
              >
                {adding ? 'Adding…' : 'Add'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
