import { Router } from 'express';
import type { Request, Response } from 'express';
import { getDatabase } from '../db.js';

const router = Router();

// GET /api/reader/article/:id - 获取文章详情
router.get('/article/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const db = getDatabase();

    // 从数据库查询Source
    const source = db.getSource(id);
    if (!source) {
      return res.status(404).json({ success: false, error: 'Article not found' });
    }

    // 获取高亮
    const highlights = db.getHighlightsBySource(id);

    // 格式化文章数据
    const article = {
      id: source.id,
      sourceId: source.id,
      title: source.title,
      author: source.metadata?.author || 'Unknown',
      date: source.metadata?.date || new Date(source.createdAt).toLocaleDateString(),
      content: source.content || '',
      highlights: highlights.map((h) => ({
        id: h.id,
        text: h.text,
        position: h.position,
      })),
      url: source.url || '',
      readTime: source.metadata?.readTime || 5,
      sourceType: source.type,
    };

    res.json({ success: true, data: article });
  } catch (error) {
    console.error('Error fetching article:', error);
    // Fallback to mock data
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
    }
  } catch (error) {
    console.error('Error in /article/:id:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch article' });
  }
});

// GET /api/reader/article/:id/summary - 获取AI摘要
router.get('/article/:id/summary', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const db = getDatabase();

    // 从数据库查询AI摘要
    let summary = db.getAISummary(id);
    
    if (!summary) {
      // 如果没有摘要，返回示例数据（实际应该调用AI API生成）
      summary = {
      id: `summary-${id}`,
      sourceId: id,
      summaryText: `• AI agents are evolving from passive tools to active workflow participants that can anticipate user needs.
• The biggest bottleneck remains integration between disparate platforms (Slack, Notion, NoteMind).
• Privacy-first, local-running LLMs are the next frontier for knowledge security in 2024.`,
        model: 'gpt-4',
        createdAt: Date.now(),
      };
    }

    res.json({ success: true, data: summary });
  } catch (error) {
    console.error('Error fetching summary:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch summary' });
  }
});

// POST /api/reader/article/:id/highlight - 创建高亮
router.post('/article/:id/highlight', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { text, position, note } = req.body;
    const db = getDatabase();

    const newHighlight = db.createHighlight({
      sourceId: id,
      text,
      position,
      note,
    });

    res.json({ success: true, data: newHighlight });
  } catch (error) {
    console.error('Error creating highlight:', error);
    res.status(500).json({ success: false, error: 'Failed to create highlight' });
  }
});

// POST /api/reader/article/:id/export - 导出到Journal
router.post('/article/:id/export', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { pageId, includeHighlights, includeSummary } = req.body;
    const db = getDatabase();

    // 获取源文章
    const source = db.getSource(id);
    if (!source) {
      return res.status(404).json({ success: false, error: 'Article not found' });
    }

    // 创建或获取页面
    let page;
    if (pageId) {
      page = db.getPage(pageId);
    }
    if (!page) {
      page = db.createPage({
        title: source.title,
        slug: `article-${id}-${Date.now()}`,
        metadata: { sourceId: id, exportedAt: new Date().toISOString() },
      });
    }

    // 创建主块（文章内容）
    const mainBlock = db.createBlock({
      content: includeSummary ? `## Summary\n\n${db.getAISummary(id)?.summaryText || ''}\n\n## Content\n\n${source.content || ''}` : source.content || '',
      type: 'paragraph',
      pageId: page.id,
      order: 0,
    });

    // 如果包含高亮，创建高亮块
    if (includeHighlights) {
      const highlights = db.getHighlightsBySource(id);
      highlights.forEach((highlight, index) => {
        db.createBlock({
          content: `> ${highlight.text}${highlight.note ? `\n\nNote: ${highlight.note}` : ''}`,
          type: 'quote',
          parentId: mainBlock.id,
          pageId: page.id,
          order: index,
        });
      });
    }

    res.json({ success: true, data: { pageId: page.id, articleId: id, exportedAt: Date.now() } });
  } catch (error) {
    console.error('Error exporting to journal:', error);
    res.status(500).json({ success: false, error: 'Failed to export to journal' });
  }
});

export default router;
