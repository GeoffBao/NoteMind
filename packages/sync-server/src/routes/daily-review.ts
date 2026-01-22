import { Router } from 'express';
import type { Request, Response } from 'express';
import { getDatabase } from '../db.js';

const router = Router();

// GET /api/daily-review/today - 获取今日回顾
router.get('/today', async (req: Request, res: Response) => {
  try {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const db = getDatabase();

    // 从数据库查询今日需要回顾的高亮
    let reviews = db.getDailyReviewsByDate(today);

    // 如果没有数据，返回示例数据
    if (reviews.length === 0) {
      const mockReviews = [
      {
        id: 'review-1',
        highlightId: 'highlight-1',
        highlight: {
          id: 'highlight-1',
          text: 'The screen shows a beautiful, card-based interface where 5 random highlights from the user\'s past readings are presented for spaced repetition.',
          source: {
            id: 'source-1',
            title: 'The Design of Everyday Things',
            author: 'Don Norman',
            chapter: 'Chapter 4: Knowing What to Do',
            coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCm3JGU1ksiQyKv2J44WLXgHG5pMk35v7hfon2kyZTRfjnq0NAZz6o4jFCNzfCGiD88HgPUVZXw-_S02FB3ADMFlLqsd6dr6Y7ZGsoXuv3TOy4313ql0Mh1YBHWmRx-MVRmHZLPr0T76httWzER65ZJ5PYNY2F9Yd04CRPfcQDGoZoLvdcvn17nPfoLkaIP030-IAtEghNJjMSXZdVwwHMhrjn3JzTgdLvoNGEFWTsIkGuZpF7vkjtMfrC0ZEFgLs31s3rbljTU4rW9',
          },
        },
        reviewDate: today,
        status: 'pending',
        repetitionCount: 0,
        intervalDays: 1,
      },
      {
        id: 'review-2',
        highlightId: 'highlight-2',
        highlight: {
          id: 'highlight-2',
          text: 'Another important concept about design and usability.',
          source: {
            id: 'source-1',
            title: 'The Design of Everyday Things',
            author: 'Don Norman',
            chapter: 'Chapter 3: Design Principles',
            coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCm3JGU1ksiQyKv2J44WLXgHG5pMk35v7hfon2kyZTRfjnq0NAZz6o4jFCNzfCGiD88HgPUVZXw-_S02FB3ADMFlLqsd6dr6Y7ZGsoXuv3TOy4313ql0Mh1YBHWmRx-MVRmHZLPr0T76httWzER65ZJ5PYNY2F9Yd04CRPfcQDGoZoLvdcvn17nPfoLkaIP030-IAtEghNJjMSXZdVwwHMhrjn3JzTgdLvoNGEFWTsIkGuZpF7vkjtMfrC0ZEFgLs31s3rbljTU4rW9',
          },
        },
        reviewDate: today,
        status: 'pending',
        repetitionCount: 0,
        intervalDays: 1,
      },
      {
        id: 'review-3',
        highlightId: 'highlight-3',
        highlight: {
          id: 'highlight-3',
          text: 'A third highlight for testing the review system.',
          source: {
            id: 'source-2',
            title: 'Thinking, Fast and Slow',
            author: 'Daniel Kahneman',
            chapter: 'Chapter 1: Two Systems',
            coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCm3JGU1ksiQyKv2J44WLXgHG5pMk35v7hfon2kyZTRfjnq0NAZz6o4jFCNzfCGiD88HgPUVZXw-_S02FB3ADMFlLqsd6dr6Y7ZGsoXuv3TOy4313ql0Mh1YBHWmRx-MVRmHZLPr0T76httWzER65ZJ5PYNY2F9Yd04CRPfcQDGoZoLvdcvn17nPfoLkaIP030-IAtEghNJjMSXZdVwwHMhrjn3JzTgdLvoNGEFWTsIkGuZpF7vkjtMfrC0ZEFgLs31s3rbljTU4rW9',
          },
        },
        reviewDate: today,
        status: 'reviewed',
        reviewedAt: Date.now() - 3600000,
        repetitionCount: 1,
        intervalDays: 1,
      },
    ];

      reviews = mockReviews.filter((r) => r.status === 'pending');
    }

    const totalToday = reviews.length;
    const completed = reviews.filter((r) => r.status === 'reviewed').length;

    res.json({
      success: true,
      data: {
        reviews: reviews.filter((r) => r.status === 'pending'),
        progress: {
          current: completed + 1, // +1 for the one being reviewed
          total: totalToday,
          percentage: totalToday > 0 ? Math.round(((completed + 1) / totalToday) * 100) : 0,
        },
      },
    });
  } catch (error) {
    console.error('Error fetching daily review:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch daily review' });
  }
});

// GET /api/daily-review/stats - 获取用户统计
router.get('/stats', async (req: Request, res: Response) => {
  try {
    const db = getDatabase();
    const stats = db.getUserStats('default');

    // 计算高亮总数变化（简化版，实际应该对比历史数据）
    const totalHighlights = stats.totalHighlights || 0;
    const totalHighlightsChange = 12; // 可以从历史数据计算

    res.json({
      success: true,
      data: {
        totalHighlights,
        totalHighlightsChange,
        currentStreak: stats.currentStreak || 0,
        lastReviewDate: stats.lastReviewDate || new Date().toISOString().split('T')[0],
      },
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch stats' });
  }
});

// POST /api/daily-review/:id/action - 执行回顾操作
router.post('/:id/action', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { action, journalId, journalDate } = req.body; // 'discard', 'add_to_journal', 'keep_in_rotation'
    const db = getDatabase();

    const review = db.getDailyReview(id);
    if (!review) {
      return res.status(404).json({ success: false, error: 'Review not found' });
    }

    // SM-2算法：根据难度调整下次复习时间
    let nextReviewDate: string | null = null;
    let intervalDays = review.intervalDays || 1;
    let easeFactor = review.easeFactor || 2.5;
    let repetitionCount = review.repetitionCount || 0;

    if (action === 'keep_in_rotation') {
      // SM-2算法简化版
      repetitionCount += 1;
      if (repetitionCount === 1) {
        intervalDays = 1;
      } else if (repetitionCount === 2) {
        intervalDays = 6;
      } else {
        intervalDays = Math.round(intervalDays * easeFactor);
      }

      const today = new Date();
      const nextDate = new Date(today);
      nextDate.setDate(today.getDate() + intervalDays);
      nextReviewDate = nextDate.toISOString().split('T')[0];
    }

    // 如果action是add_to_journal，关联到Journal
    if (action === 'add_to_journal') {
      let journal;
      if (journalId) {
        journal = db.getJournal(journalId);
        if (!journal) {
          return res.status(404).json({ success: false, error: 'Journal not found' });
        }
      } else if (journalDate) {
        journal = db.getDailyJournal(journalDate);
        if (!journal) {
          const today = new Date(journalDate);
          const title = today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
          const newPage = db.createJournal({
            title,
            journalDate,
            journalType: 'daily',
          });
          journal = db.getJournal(newPage.id);
        }
      } else {
        // 默认使用今天的Daily Journal
        const today = new Date().toISOString().split('T')[0];
        journal = db.getDailyJournal(today);
        if (!journal) {
          const todayDate = new Date();
          const title = todayDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
          const newPage = db.createJournal({
            title,
            journalDate: today,
            journalType: 'daily',
          });
          journal = db.getJournal(newPage.id);
        }
      }

      // 关联Highlight到Journal
      db.linkHighlightToJournal(journal.id, review.highlightId);

      // 获取Highlight详情
      const highlight = db.getHighlight(review.highlightId);
      if (highlight) {
        // 关联Source到Journal
        db.linkSourceToJournal(journal.id, highlight.sourceId);

        // 在Journal中创建Highlight块
        db.createBlock({
          content: `> ${highlight.text}${highlight.note ? `\n\nNote: ${highlight.note}` : ''}`,
          type: 'quote',
          parentId: null,
          pageId: journal.id,
          order: 0,
        });
      }
    }

    // 更新数据库
    db.updateDailyReview(id, {
      status: action === 'discard' ? 'discarded' : action === 'add_to_journal' ? 'reviewed' : 'kept',
      reviewedAt: Date.now(),
      ...(nextReviewDate != null && { nextReviewDate }),
      intervalDays,
      repetitionCount,
    });

    // 更新用户统计
    if (action === 'keep_in_rotation' || action === 'add_to_journal') {
      const stats = db.getUserStats('default');
      const today = new Date().toISOString().split('T')[0];
      const lastReview = stats.lastReviewDate;
      
      let currentStreak = stats.currentStreak || 0;
      if (lastReview) {
        const lastDate = new Date(lastReview);
        const todayDate = new Date(today);
        const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
          currentStreak += 1;
        } else if (diffDays > 1) {
          currentStreak = 1; // 重置连续天数
        }
      } else {
        currentStreak = 1;
      }

      db.updateUserStats('default', {
        currentStreak,
        lastReviewDate: today,
      });
    }

    const updated = db.getDailyReview(id);
    res.json({ success: true, data: updated });
  } catch (error) {
    console.error('Error processing review action:', error);
    res.status(500).json({ success: false, error: 'Failed to process review action' });
  }
});

export default router;
