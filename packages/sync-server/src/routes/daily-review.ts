import { Router } from 'express';
import type { Request, Response } from 'express';

const router = Router();

// GET /api/daily-review/today - 获取今日回顾
router.get('/today', async (req: Request, res: Response) => {
  try {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

    // TODO: 从数据库查询今日需要回顾的高亮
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

    const pendingReviews = mockReviews.filter((r) => r.status === 'pending');
    const totalToday = mockReviews.length;
    const completed = mockReviews.filter((r) => r.status === 'reviewed').length;

    res.json({
      success: true,
      data: {
        reviews: pendingReviews,
        progress: {
          current: completed + 1, // +1 for the one being reviewed
          total: totalToday,
          percentage: Math.round(((completed + 1) / totalToday) * 100),
        },
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch daily review' });
  }
});

// GET /api/daily-review/stats - 获取用户统计
router.get('/stats', async (req: Request, res: Response) => {
  try {
    // TODO: 从数据库查询
    const mockStats = {
      totalHighlights: 1248,
      totalHighlightsChange: 12, // +12%
      currentStreak: 15,
      lastReviewDate: new Date().toISOString().split('T')[0],
    };

    res.json({ success: true, data: mockStats });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch stats' });
  }
});

// POST /api/daily-review/:id/action - 执行回顾操作
router.post('/:id/action', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { action } = req.body; // 'discard', 'add_to_journal', 'keep_in_rotation'

    // TODO: 更新数据库，实现SM-2算法
    let nextReviewDate: string | null = null;
    let intervalDays = 1;

    if (action === 'keep_in_rotation') {
      // SM-2算法：根据难度调整下次复习时间
      const today = new Date();
      const nextDate = new Date(today);
      nextDate.setDate(today.getDate() + intervalDays);
      nextReviewDate = nextDate.toISOString().split('T')[0];
    }

    const updated = {
      id,
      status: action === 'discard' ? 'discarded' : action === 'add_to_journal' ? 'reviewed' : 'kept',
      reviewedAt: Date.now(),
      nextReviewDate,
      intervalDays,
      repetitionCount: 1,
    };

    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to process review action' });
  }
});

export default router;
