import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { whiteboardApi, type WhiteboardCard } from '@/services/api';
import WhiteboardCanvas from '@/components/whiteboard/WhiteboardCanvas';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function Whiteboard() {
  const navigate = useNavigate();
  const [cards, setCards] = useState<WhiteboardCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    whiteboardApi
      .getCards({ limit: 80 })
      .then((res) => {
        if (cancelled || !res.success || !res.data) return;
        setCards(res.data);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const filtered = searchQuery.trim()
    ? cards.filter(
        (c) =>
          c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (c.excerpt && c.excerpt.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : cards;

  const handleCardClick = useCallback(
    (card: WhiteboardCard) => {
      if (card.type === 'source' && card.subType === 'journal') {
        const date = card.payload?.journalDate as string | undefined;
        if (date) navigate(`/journals/daily/${date}`);
        else navigate(`/journals`);
        return;
      }
      if (card.type === 'source') {
        navigate(`/library`);
        return;
      }
      if (card.type === 'note') {
        navigate(`/notes`);
        return;
      }
      if (card.type === 'creation') {
        navigate(`/board/${card.payload?.boardId ?? 'default'}`);
        return;
      }
      navigate('/');
    },
    [navigate]
  );

  return (
    <div className="flex flex-col" style={{ minHeight: 'calc(100vh - 3.5rem)' }}>
      <div className="border-b flex-shrink-0 flex items-center justify-between gap-4 p-4 bg-background">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <h1 className="text-xl font-bold truncate">白板</h1>
          <p className="text-sm text-muted-foreground hidden sm:inline truncate">
            Heptabase-style · Cards = Sources + Notes + Creations (Journals 即 Sources)
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="relative w-64">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="搜索卡片..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 h-9"
            />
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0" style={{ height: 'calc(100vh - 7rem)' }}>
        {loading ? (
          <div className="h-full flex items-center justify-center text-muted-foreground">
            加载白板卡片…
          </div>
        ) : filtered.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <p>{searchQuery ? '无匹配卡片' : '暂无卡片'}</p>
            <p className="text-sm">
              {searchQuery ? '尝试其他关键词' : 'Library 来源、Journals、Notes、Creations 会显示于此'}
            </p>
          </div>
        ) : (
          <WhiteboardCanvas cards={filtered} onCardClick={handleCardClick} />
        )}
      </div>
    </div>
  );
}
