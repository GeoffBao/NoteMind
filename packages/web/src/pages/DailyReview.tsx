import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ModuleNavBar from '@/components/ModuleNavBar';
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
    try {
      const response = await dailyReviewApi.getToday();
      if (response.success && response.data) {
        setReviews((response.data as any).reviews || []);
      } else {
        // Mock data for development
        const mockReviews: Review[] = [
          {
            id: 'review-1',
            highlightId: 'h1',
            highlight: {
              id: 'h1',
              text: 'Wealth is what you don\'t see. Spending money to show people how much money you have is the fastest way to have less money.',
              source: {
                id: 'source-1',
                title: 'The Psychology of Money',
                author: 'Morgan Housel',
                chapter: 'Chapter 1',
                coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
              },
            },
            reviewDate: new Date().toISOString(),
            status: 'pending',
            repetitionCount: 0,
            intervalDays: 1,
          },
          {
            id: 'review-2',
            highlightId: 'h2',
            highlight: {
              id: 'h2',
              text: 'Your brain is for having ideas, not storing them. Externalize your thinking to free up mental space.',
              source: {
                id: 'source-2',
                title: 'Building a Second Brain',
                author: 'Tiago Forte',
                chapter: 'Introduction',
                coverImage: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400',
              },
            },
            reviewDate: new Date().toISOString(),
            status: 'pending',
            repetitionCount: 1,
            intervalDays: 3,
          },
        ];
        setReviews(mockReviews);
      }
    } catch (error) {
      console.error('Failed to load reviews:', error);
    }
    setLoading(false);
  };

  const loadStats = async () => {
    try {
      const response = await dailyReviewApi.getStats();
      if (response.success && response.data) {
        setStats(response.data as Stats);
      } else {
        // Mock stats
        setStats({
          totalHighlights: 1248,
          totalHighlightsChange: 12,
          currentStreak: 15,
          lastReviewDate: new Date().toISOString(),
        });
      }
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const handleAction = async (action: 'discard' | 'add_to_journal' | 'keep_in_rotation') => {
    if (currentIndex >= reviews.length) return;

    const currentReview = reviews[currentIndex];
    setProcessing(true);

    try {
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
      } else {
        // Even if API fails, move to next for demo
        if (currentIndex < reviews.length - 1) {
          setCurrentIndex(currentIndex + 1);
        } else {
          alert('今日回顾完成！');
          navigate('/library');
        }
      }
    } catch (error) {
      console.error('Failed to perform action:', error);
      // Move to next even on error for demo
      if (currentIndex < reviews.length - 1) {
        setCurrentIndex(currentIndex + 1);
      }
    }
    setProcessing(false);
  };

  const currentReview = reviews[currentIndex];
  const progress = reviews.length > 0 ? Math.round(((currentIndex + 1) / reviews.length) * 100) : 0;

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background-light dark:bg-background-dark text-gray-900 dark:text-white transition-colors duration-200">
      <ModuleNavBar />
      <div className="flex flex-1 min-h-0">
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
              onClick={() => navigate('/')}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary-dark/10 dark:hover:bg-secondary-dark/50 transition-colors"
            >
              <span className="material-symbols-outlined text-gray-600 dark:text-white">schedule</span>
              <p className="text-sm font-medium">Recent</p>
            </button>
            <button
              onClick={() => navigate('/library')}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary-dark/10 dark:hover:bg-secondary-dark/50 transition-colors"
            >
              <span className="material-symbols-outlined text-gray-600 dark:text-white">auto_stories</span>
              <p className="text-sm font-medium">Reading List</p>
            </button>
            <button
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 dark:bg-secondary-dark text-primary dark:text-white"
            >
              <span className="material-symbols-outlined fill-icon">calendar_today</span>
              <p className="text-sm font-medium">Daily Review</p>
            </button>
            <button className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary-dark/10 dark:hover:bg-secondary-dark/50 transition-colors">
              <span className="material-symbols-outlined text-gray-600 dark:text-white">stylus_note</span>
              <p className="text-sm font-medium">Highlights</p>
            </button>
          </nav>
          {/* Stats Section */}
          {stats && (
            <div className="mt-4 flex flex-col gap-3 px-3">
              <p className="text-[10px] uppercase tracking-widest text-accent-dark font-bold">Performance</p>
              <div className="flex flex-col gap-2">
                <div className="flex flex-col gap-1 p-3 bg-background-light dark:bg-secondary-dark rounded-xl">
                  <p className="text-accent-dark text-[11px] font-medium uppercase">Total Highlights</p>
                  <div className="flex items-end justify-between">
                    <p className="text-xl font-bold leading-none">{stats.totalHighlights.toLocaleString()}</p>
                    <p className="text-[#07880e] text-xs font-bold">+{stats.totalHighlightsChange}%</p>
                  </div>
                </div>
                <div className="flex flex-col gap-1 p-3 bg-background-light dark:bg-secondary-dark rounded-xl">
                  <p className="text-accent-dark text-[11px] font-medium uppercase">Current Streak</p>
                  <div className="flex items-end justify-between">
                    <p className="text-xl font-bold leading-none">{stats.currentStreak} Days</p>
                    <p className="text-[#07880e] text-xs font-bold">🔥</p>
                  </div>
                </div>
              </div>
            </div>
          )}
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

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto flex flex-col items-center justify-center p-8 relative">
        <div className="absolute inset-0 opacity-40 pointer-events-none bg-[radial-gradient(#e6e0db_1px,transparent_1px)] [background-size:20px_20px] dark:bg-[radial-gradient(#3d2e1f_1px,transparent_1px)]" />
        <div className="w-full max-w-3xl flex flex-col gap-8 relative z-10">
          {/* Progress Header */}
          <div className="flex flex-col gap-3 w-full max-w-xl mx-auto">
            <div className="flex gap-6 justify-between items-end">
              <h2 className="text-2xl font-bold font-display text-gray-900 dark:text-white">Daily Review</h2>
              <p className="text-gray-900 dark:text-accent-dark text-sm font-medium">
                {currentIndex + 1} of {reviews.length} Highlights
              </p>
            </div>
            <div className="h-2 rounded-full bg-secondary-dark/20 dark:bg-secondary-dark overflow-hidden">
              <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
            </div>
            <p className="text-accent-dark text-xs italic text-center font-display">
              "Reading is like breathing in, writing is like breathing out."
            </p>
          </div>

          {/* Card */}
          {loading ? (
            <div className="text-center text-accent-dark">Loading...</div>
          ) : currentReview ? (
            <div className="bg-white dark:bg-secondary-dark rounded-xl shadow-xl overflow-hidden border border-secondary-dark/30">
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
                      <span className="material-symbols-outlined text-accent-dark cursor-pointer hover:text-primary">share</span>
                    </div>
                    <blockquote className="text-gray-900 dark:text-white text-2xl md:text-3xl font-medium leading-relaxed italic font-display">
                      "{currentReview.highlight.text}"
                    </blockquote>
                    <div className="flex flex-col gap-1 border-l-2 border-primary/30 pl-4 py-1">
                      <p className="text-gray-900 dark:text-white text-base font-bold font-display">
                        {currentReview.highlight.source.title}
                      </p>
                      <p className="text-accent-dark text-sm italic font-display">
                        {currentReview.highlight.source.author} • {currentReview.highlight.source.chapter}
                      </p>
                    </div>
                  </div>
                  {/* Button Group */}
                  <div className="mt-10 flex flex-wrap gap-3">
                    <Button
                      onClick={() => handleAction('discard')}
                      disabled={processing}
                      className="flex-1 flex min-w-[120px] items-center justify-center gap-2 rounded-lg h-12 px-6 bg-background-light dark:bg-secondary-dark hover:bg-secondary-dark/20 dark:hover:bg-secondary-dark/80 text-gray-900 dark:text-white text-sm font-bold transition-all border border-secondary-dark/30"
                    >
                      <span className="material-symbols-outlined text-base">delete</span>
                      <span>Discard</span>
                    </Button>
                    <Button
                      onClick={() => handleAction('add_to_journal')}
                      disabled={processing}
                      className="flex-1 flex min-w-[120px] items-center justify-center gap-2 rounded-lg h-12 px-6 bg-white dark:bg-background-dark hover:bg-primary/5 text-primary text-sm font-bold border-2 border-primary transition-all"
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
            <div className="text-center text-accent-dark">No reviews for today</div>
          )}

          {/* Footer Navigation */}
          {reviews.length > 0 && (
            <div className="flex justify-center items-center gap-10 text-accent-dark">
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
                    className={`size-2 rounded-full transition-colors ${
                      i === currentIndex ? 'bg-primary' : 'bg-secondary-dark/30'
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
    </div>
  );
}
