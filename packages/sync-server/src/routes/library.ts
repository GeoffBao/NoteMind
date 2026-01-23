import { Router } from 'express';
import type { Request, Response } from 'express';
import { getDatabase } from '../db.js';

const router = Router();

// GET /api/library/content - 获取内容列表
router.get('/content', async (req: Request, res: Response) => {
  const { status = 'inbox', limit = 50, offset = 0 } = req.query;
  try {
    const db = getDatabase();
    
    // 从数据库查询
    const contentCards = db.getContentCards({
      status: status as string,
      limit: Number(limit),
      offset: Number(offset),
    });

    // 如果没有数据，返回空数组（前端会显示mock数据作为fallback）
    res.json({
      success: true,
      data: contentCards,
      pagination: {
        total: contentCards.length,
        limit: Number(limit),
        offset: Number(offset),
      },
    });
  } catch (error) {
    console.error('Error fetching content:', error);
    // Fallback to mock data
    const mockContent = [
      {
        id: 'content-1',
        sourceId: 'source-1',
        title: 'The Future of AI Agents in Daily Productivity',
        excerpt: 'How autonomous agents are reshaping our digital workflows and the way we organize information...',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4EqsUYdqOB_rQY7Auy3pQ9I8csXFikVyLXq_Wl6Pblaxkeum5Gvrpx6dfAnTnWJ2p7EOoU2QSPtmO111ZXq6SAaNE-W0UC9xyzcQSj5B0Xd3IRVfoVsXBRmWOvAHJGTRB6nZHXBB3IqZKfmbkbqmvgVRgQpOajT1ZJmKywOZwLmiN1cVu1x6HNctVbQPFM7I3v42Jl6ftD8nu68X_HPlmYSahSue3yh96FRLFAxlM_qBOvMT4UGbazw3u3J5WuYwF5-R_4jIm9ZD2',
        sourceType: 'medium',
        readTime: 8,
        status: 'inbox',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
      {
        id: 'content-2',
        sourceId: 'source-2',
        title: 'Understanding Personal Knowledge Management (PKM)',
        excerpt: 'A deep dive into the second brain methodology and why the tools we use today are failing us...',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzjNfoD53jR1YkkGRlyPHKfmRMo0K14bktkGgHBNhOVrerc8Da7PJ7YycEYSM-h6EbC0PSil_7QniZ7fGDxalygmGlNN7zt-a3Zy_qn4QJDCnxocQYnaxOliiyDHkJGuTtxgk01NzwQjPDh-KBKg9SGbXdblkNdHm1nJea7mORA8wg3XZz9YuxYXrZ6S5Ee2zq6nrzIHkPcNGsSgr0h0gppQgvZNnA0KRPR9Y4zDwavqapxKPAp5fgJjs38zJv-AtCgRVdhlzaYUsJ',
        sourceType: 'substack',
        readTime: 12,
        status: 'inbox',
        createdAt: Date.now() - 86400000,
        updatedAt: Date.now() - 86400000,
      },
      {
        id: 'content-3',
        sourceId: 'source-3',
        title: 'Cognitive Load in Modern UI Design',
        excerpt: 'Why minimalism is more than just an aesthetic choice, it\'s a mental health necessity for users...',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCY5y9DffOOp5YX6hKyRp-lDoVe5TAgoO6riSMJF5wlOCkvJE_iij85_cT7-KYRgGPYhaG_Wc_2e0g3TLcjqoJp2IFjpk51R62wUqB5ygbDUwaYYDcntPpp47CrEZx5OBkckv31ITTF51DOwS2oqMMKzCpjZ3o9SffzfeqbqqRvLDgkaLtUiy5hXMa_n-YFFbLL5evlqhPYtLy1XTqL7O__6UvjEIntCZLvmNyAAGY6zW05lnavNxilLbgojtRDfiA7U84H-j0u5rHC',
        sourceType: 'the_verge',
        readTime: 5,
        status: 'inbox',
        createdAt: Date.now() - 172800000,
        updatedAt: Date.now() - 172800000,
      },
    ];

    res.json({
      success: true,
      data: mockContent,
      pagination: {
        total: mockContent.length,
        limit: Number(limit),
        offset: Number(offset),
      },
    });
  }
});

// GET /api/library/rss-feeds - 获取RSS订阅列表
router.get('/rss-feeds', async (req: Request, res: Response) => {
  try {
    const db = getDatabase();
    const feeds = db.getAllRssFeeds();
    
    // 如果没有数据，返回示例数据
    if (feeds.length === 0) {
      const mockFeeds = [
        { id: 'feed-1', name: 'The Verge', url: 'https://www.theverge.com/rss/index.xml', iconColor: 'orange' },
        { id: 'feed-2', name: 'Medium Tech', url: 'https://medium.com/feed/tag/technology', iconColor: 'green' },
        { id: 'feed-3', name: 'Substack Focus', url: 'https://substack.com/feed', iconColor: 'blue' },
      ];
      res.json({ success: true, data: mockFeeds });
    } else {
      res.json({ success: true, data: feeds });
    }
  } catch (error) {
    console.error('Error fetching RSS feeds:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch RSS feeds' });
  }
});

// POST /api/library/rss-feeds - 添加RSS订阅
router.post('/rss-feeds', async (req: Request, res: Response) => {
  try {
    const { name, url, iconColor } = req.body;
    const db = getDatabase();
    
    const newFeed = db.createRssFeed({
      name,
      url,
      iconColor: iconColor || 'gray',
    });

    res.json({ success: true, data: newFeed });
  } catch (error) {
    console.error('Error adding RSS feed:', error);
    res.status(500).json({ success: false, error: 'Failed to add RSS feed' });
  }
});

// POST /api/library/content - Add content from URL (Inbox "Add Content")
router.post('/content', async (req: Request, res: Response) => {
  try {
    const { url, title, excerpt, imageUrl, sourceType } = req.body;
    if (!url || typeof url !== 'string' || !url.trim()) {
      res.status(400).json({ success: false, error: 'url is required' });
      return;
    }
    const db = getDatabase();
    const card = db.addContentFromUrl(url.trim(), {
      title: title?.trim(),
      excerpt: excerpt?.trim(),
      imageUrl: imageUrl?.trim(),
      sourceType: sourceType?.trim(),
    });
    res.json({ success: true, data: card });
  } catch (error) {
    console.error('Error adding content:', error);
    res.status(500).json({ success: false, error: 'Failed to add content' });
  }
});

// PUT /api/library/content/:id/status - 更新内容状态
router.put('/content/:id/status', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'inbox', 'later', 'archive'
    const db = getDatabase();

    db.updateContentCardStatus(id, status);
    res.json({ success: true, data: { id, status } });
  } catch (error) {
    console.error('Error updating content status:', error);
    res.status(500).json({ success: false, error: 'Failed to update content status' });
  }
});

export default router;
