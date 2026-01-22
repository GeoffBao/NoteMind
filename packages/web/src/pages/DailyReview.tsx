import { useState, useEffect } from 'react';
import { dailyReviewApi } from '@/services/api';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface Review {
  id: string;
  highlightId: string;
  highlight: {
    id: string;
    text: string;
    source: {
      id: string;
      title: string;
      author: string;
      chapter: string;
      coverImage: string;
    };
  };
  reviewDate: string;
  status: 'pending' | 'reviewed' | 'discarded' | 'kept';
  repetitionCount: number;
  intervalDays: number;
}

interface Stats {
  totalHighlights: number;
  totalHighlightsChange: number;
  currentStreak: number;
  lastReviewDate: string;
}

export default function DailyReview() {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    loadTodayReviews();
    loadStats();
  }, []);

  const loadTodayReviews = async () => {
    setLoading(true);
    const response = await dailyReviewApi.getToday();
    if (response.success && response.data) {
      setReviews((response.data as any).reviews || []);
    }
    setLoading(false);
  };

  const loadStats = async () => {
    const response = await dailyReviewApi.getStats();
    if (response.success && response.data) {
      setStats(response.data as Stats);
    }
  };

  const handleAction = async (action: 'discard' | 'add_to_journal' | 'keep_in_rotation') => {
    if (currentIndex >= reviews.length) return;

    const currentReview = reviews[currentIndex];
    setProcessing(true);

    const response = await dailyReviewApi.performAction(currentReview.id, action);
    if (response.success) {
      // 移动到下一个
      if (currentIndex < reviews.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        // 完成所有回顾
        alert('今日回顾完成！');
        navigate('/library');
      }
      // 重新加载列表
      loadTodayReviews();
    }
    setProcessing(false);
  };

  const currentReview = reviews[currentIndex];
  const progress = reviews.length > 0 ? Math.round(((currentIndex + 1) / reviews.length) * 100) : 0;

  return (
    <div className="flex h-screen overflow-hidden bg-[#f8f7f6] dark:bg-[#221910]">
      {/* SideNavBar */}
      <aside className="w-64 border-r border-[#e6e0db] dark:border-[#3d2e1f] flex flex-col justify-between p-6 bg-white dark:bg-[#2c2116]">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <div className="bg-primary rounded-full size-10 flex items-center justify-center text-white">
              <span className="material-symbols-outlined">psychology</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-[#181411] dark:text-white text-lg font-bold leading-none">NoteMind</h1>
              <p className="text-[#897561] dark:text-[#b5a08c] text-xs">Knowledge Manager</p>
            </div>
          </div>
          <nav className="flex flex-col gap-2">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#f4f2f0] dark:hover:bg-[#3d2e1f] transition-colors"
            >
              <span className="material-symbols-outlined text-[#181411] dark:text-[#f4f2f0]">home</span>
              <p className="text-sm font-medium">Home</p>
            </button>
            <button
              onClick={() => navigate('/library')}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#f4f2f0] dark:hover:bg-[#3d2e1f] transition-colors"
            >
              <span className="material-symbols-outlined text-[#181411] dark:text-[#f4f2f0]">auto_stories</span>
              <p className="text-sm font-medium">Library</p>
            </button>
            <button
              onClick={() => navigate('/library')}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#f4f2f0] dark:hover:bg-[#3d2e1f] transition-colors"
            >
              <span className="material-symbols-outlined text-[#181411] dark:text-[#f4f2f0]">rss_feed</span>
              <p className="text-sm font-medium">RSS Feed</p>
            </button>
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary active-nav">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                calendar_today
              </span>
              <p className="text-sm font-bold">Daily Review</p>
            </div>
          </nav>
          {/* Stats Section */}
          {stats && (
            <div className="mt-4 flex flex-col gap-3">
              <p className="text-[10px] uppercase tracking-widest text-[#897561] font-bold px-3">Performance</p>
              <div className="flex flex-col gap-2 px-3">
                <div className="flex flex-col gap-1 p-3 bg-background-light dark:bg-[#3d2e1f] rounded-lg border border-[#e6e0db] dark:border-[#4d3a28]">
                  <p className="text-[#897561] text-[11px] font-medium uppercase">Total Highlights</p>
                  <div className="flex items-end justify-between">
                    <p className="text-xl font-bold leading-none">{stats.totalHighlights.toLocaleString()}</p>
                    <p className="text-[#07880e] text-xs font-bold">+{stats.totalHighlightsChange}%</p>
                  </div>
                </div>
                <div className="flex flex-col gap-1 p-3 bg-background-light dark:bg-[#3d2e1f] rounded-lg border border-[#e6e0db] dark:border-[#4d3a28]">
                  <p className="text-[#897561] text-[11px] font-medium uppercase">Current Streak</p>
                  <div className="flex items-end justify-between">
                    <p className="text-xl font-bold leading-none">{stats.currentStreak} Days</p>
                    <p className="text-[#07880e] text-xs font-bold">🔥</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <button className="flex items-center gap-3 px-3 py-2 hover:bg-[#f4f2f0] dark:hover:bg-[#3d2e1f] rounded-lg">
            <span className="material-symbols-outlined text-[#181411] dark:text-[#f4f2f0]">settings</span>
            <p className="text-sm font-medium">Settings</p>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto flex flex-col items-center justify-center p-8 relative">
        <div className="absolute inset-0 opacity-40 pointer-events-none bg-[radial-gradient(#e6e0db_1px,transparent_1px)] [background-size:20px_20px] dark:bg-[radial-gradient(#3d2e1f_1px,transparent_1px)]" />
        <div className="w-full max-w-3xl flex flex-col gap-8 relative z-10">
          {/* Progress Header */}
          <div className="flex flex-col gap-3 w-full max-w-xl mx-auto">
            <div className="flex gap-6 justify-between items-end">
              <h2 className="text-2xl font-bold text-[#181411] dark:text-white">Daily Review</h2>
              <p className="text-[#181411] dark:text-[#b5a08c] text-sm font-medium">
                {currentIndex + 1} of {reviews.length} Highlights
              </p>
            </div>
            <div className="h-2 rounded-full bg-[#e6e0db] dark:bg-[#3d2e1f] overflow-hidden">
              <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
            </div>
            <p className="text-[#897561] text-xs italic text-center">
              "Reading is like breathing in, writing is like breathing out."
            </p>
          </div>

          {/* Card */}
          {loading ? (
            <div className="text-center text-[#897561]">Loading...</div>
          ) : currentReview ? (
            <div className="bg-white dark:bg-[#2c2116] rounded-xl shadow-xl overflow-hidden border border-[#e6e0db] dark:border-[#3d2e1f]">
              <div className="grid grid-cols-1 md:grid-cols-3">
                <div
                  className="h-64 md:h-full bg-center bg-no-repeat bg-cover"
                  style={{ backgroundImage: `url(${currentReview.highlight.source.coverImage})` }}
                />
                <div className="col-span-2 p-8 md:p-12 flex flex-col justify-between min-h-[400px]">
                  <div className="flex flex-col gap-6">
                    <div className="flex justify-between items-start">
                      <span className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase rounded tracking-wider">
                        Highlight {currentIndex + 1} of {reviews.length}
                      </span>
                      <span className="material-symbols-outlined text-[#897561] cursor-pointer hover:text-primary">share</span>
                    </div>
                    <blockquote className="text-[#181411] dark:text-[#f4f2f0] text-2xl md:text-3xl font-medium leading-relaxed italic">
                      "{currentReview.highlight.text}"
                    </blockquote>
                    <div className="flex flex-col gap-1 border-l-2 border-primary/30 pl-4 py-1">
                      <p className="text-[#181411] dark:text-white text-base font-bold">
                        {currentReview.highlight.source.title}
                      </p>
                      <p className="text-[#897561] dark:text-[#b5a08c] text-sm italic">
                        {currentReview.highlight.source.author} • {currentReview.highlight.source.chapter}
                      </p>
                    </div>
                  </div>
                  {/* Button Group */}
                  <div className="mt-10 flex flex-wrap gap-3">
                    <Button
                      onClick={() => handleAction('discard')}
                      disabled={processing}
                      className="flex-1 flex min-w-[120px] items-center justify-center gap-2 rounded-lg h-12 px-6 bg-[#f4f2f0] dark:bg-[#3d2e1f] hover:bg-[#e6e0db] dark:hover:bg-[#4d3a28] text-[#181411] dark:text-white text-sm font-bold transition-all border border-[#e6e0db] dark:border-[#4d3a28]"
                    >
                      <span className="material-symbols-outlined text-base">delete</span>
                      <span>Discard</span>
                    </Button>
                    <Button
                      onClick={() => handleAction('add_to_journal')}
                      disabled={processing}
                      className="flex-1 flex min-w-[120px] items-center justify-center gap-2 rounded-lg h-12 px-6 bg-white dark:bg-[#2c2116] hover:bg-primary/5 text-primary text-sm font-bold border-2 border-primary transition-all"
                    >
                      <span className="material-symbols-outlined text-base">edit_note</span>
                      <span>Add to Journal</span>
                    </Button>
                    <Button
                      onClick={() => handleAction('keep_in_rotation')}
                      disabled={processing}
                      className="flex-[1.5] flex min-w-[120px] items-center justify-center gap-2 rounded-lg h-12 px-8 bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform"
                    >
                      <span className="material-symbols-outlined text-base">check_circle</span>
                      <span>Keep in Rotation</span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-[#897561]">No reviews for today</div>
          )}

          {/* Footer Navigation */}
          {reviews.length > 0 && (
            <div className="flex justify-center items-center gap-10 text-[#897561] dark:text-[#b5a08c]">
              <button
                onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
                disabled={currentIndex === 0}
                className="flex items-center gap-2 hover:text-primary transition-colors disabled:opacity-50"
              >
                <span className="material-symbols-outlined">arrow_back</span>
                <span className="text-sm font-medium">Previous</span>
              </button>
              <div className="flex gap-2">
                {reviews.map((_, i) => (
                  <div
                    key={i}
                    className={`size-2 rounded-full ${
                      i === currentIndex ? 'bg-primary' : 'bg-[#e6e0db] dark:bg-[#3d2e1f]'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => setCurrentIndex(Math.min(reviews.length - 1, currentIndex + 1))}
                disabled={currentIndex >= reviews.length - 1}
                className="flex items-center gap-2 hover:text-primary transition-colors disabled:opacity-50"
              >
                <span className="text-sm font-medium">Next</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
