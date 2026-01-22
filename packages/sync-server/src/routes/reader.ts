import { Router } from 'express';
import type { Request, Response } from 'express';

const router = Router();

// GET /api/reader/article/:id - 获取文章详情
router.get('/article/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // TODO: 从数据库查询
    const mockArticle = {
      id,
      sourceId: 'source-1',
      title: 'The Future of AI Agents in Daily Productivity',
      author: 'David Chen',
      date: 'May 12, 2024',
      content: `In the rapidly evolving landscape of personal productivity, we are witnessing a fundamental shift. We are moving from the era of "Tools for Thought" to the era of "Agents of Thought." This transition is not just semantic; it represents a change in how we interact with our own digital memory.

For decades, the burden of organization has rested squarely on the shoulders of the user. We tag, we link, we categorize, and we archive. Yet, as the volume of information grows exponentially, the overhead of maintenance often outweighs the benefits of retrieval.

## The Reactive to Proactive Shift

What makes an AI agent different from a standard search algorithm? It's agency. An agent doesn't just wait for you to search for "that meeting note from March." It surfaces the note automatically because it sees you've just joined a calendar event with the same participants. This proactive retrieval reduces cognitive load, allowing the human brain to stay in the flow state longer.

Imagine a workspace where your notes aren't just static text, but live nodes that talk to each other. When you highlight a passage in an article about machine learning, your NoteMind library could automatically suggest three other related articles you read six months ago, highlighting the contradictions or synergies between them.

This is the promise of the second brain brought to life through intelligent orchestration. It's not about replacing human thought, but about augmenting it with a persistent, intelligent partner that never forgets.`,
      highlights: [
        { id: 'h1', text: 'Tools for Thought', position: 100 },
        { id: 'h2', text: 'Agents of Thought', position: 120 },
        { id: 'h3', text: 'It surfaces the note automatically because it sees you\'ve just joined a calendar event with the same participants.', position: 500 },
      ],
      url: 'https://example.com/article',
      readTime: 8,
      sourceType: 'medium',
    };

    res.json({ success: true, data: mockArticle });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch article' });
  }
});

// GET /api/reader/article/:id/summary - 获取AI摘要
router.get('/article/:id/summary', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // TODO: 从数据库查询或生成AI摘要
    const mockSummary = {
      id: `summary-${id}`,
      sourceId: id,
      summaryText: `• AI agents are evolving from passive tools to active workflow participants that can anticipate user needs.
• The biggest bottleneck remains integration between disparate platforms (Slack, Notion, NoteMind).
• Privacy-first, local-running LLMs are the next frontier for knowledge security in 2024.`,
      model: 'gpt-4',
      createdAt: Date.now(),
    };

    res.json({ success: true, data: mockSummary });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch summary' });
  }
});

// POST /api/reader/article/:id/highlight - 创建高亮
router.post('/article/:id/highlight', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { text, position, note } = req.body;

    // TODO: 保存到数据库
    const newHighlight = {
      id: `highlight-${Date.now()}`,
      sourceId: id,
      text,
      position,
      note: note || null,
      createdAt: Date.now(),
    };

    res.json({ success: true, data: newHighlight });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to create highlight' });
  }
});

// POST /api/reader/article/:id/export - 导出到Journal
router.post('/article/:id/export', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { pageId, includeHighlights, includeSummary } = req.body;

    // TODO: 创建页面和块
    const exported = {
      pageId: pageId || `page-${Date.now()}`,
      articleId: id,
      exportedAt: Date.now(),
    };

    res.json({ success: true, data: exported });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to export to journal' });
  }
});

export default router;
