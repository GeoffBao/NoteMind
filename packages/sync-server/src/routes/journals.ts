import { Router } from 'express';
import type { Request, Response } from 'express';
import { getDatabase } from '../db.js';

const router = Router();

// GET /api/journals - 获取Journal列表
router.get('/', async (req: Request, res: Response) => {
  try {
    const { journalType, startDate, endDate, limit = 50, offset = 0 } = req.query;
    const db = getDatabase();

    const journals = db.getJournals({
      journalType: journalType as any,
      startDate: startDate as string,
      endDate: endDate as string,
      limit: Number(limit),
      offset: Number(offset),
    });

    res.json({
      success: true,
      data: journals,
      pagination: {
        total: journals.length,
        limit: Number(limit),
        offset: Number(offset),
      },
    });
  } catch (error) {
    console.error('Error fetching journals:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch journals' });
  }
});

// GET /api/journals/daily/:date - 获取指定日期的Daily Journal
router.get('/daily/:date', async (req: Request, res: Response) => {
  try {
    const { date } = req.params; // YYYY-MM-DD
    const db = getDatabase();

    let journal = db.getDailyJournal(date);

    // 如果不存在，自动创建
    if (!journal) {
      const today = new Date(date);
      const title = today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      const newPage = db.createJournal({
        title,
        journalDate: date,
        journalType: 'daily',
      });
      journal = db.getJournal(newPage.id);
    }

    // 获取关联的Blocks
    const blocks = db.getBlocksByPage(journal.id);
    
    // 获取关联的Sources和Highlights
    const linkedSources = db.getJournalLinkedSources(journal.id);
    const linkedHighlights = db.getJournalLinkedHighlights(journal.id);

    // 确保返回的数据格式正确
    const responseData = {
      id: journal.id,
      title: journal.title || 'Untitled Journal',
      slug: journal.slug || `journal-${date}`,
      journalDate: journal.journalDate || date,
      journalType: journal.journalType || 'daily',
      createdAt: journal.createdAt instanceof Date ? journal.createdAt.getTime() : (journal.createdAt || Date.now()),
      updatedAt: journal.updatedAt instanceof Date ? journal.updatedAt.getTime() : (journal.updatedAt || Date.now()),
      blocks: blocks || [],
      linkedSources: linkedSources || [],
      linkedHighlights: linkedHighlights || [],
    };

    console.log('Sending journal response:', {
      id: responseData.id,
      title: responseData.title,
      journalDate: responseData.journalDate,
      blocksCount: responseData.blocks.length,
    });

    res.json({
      success: true,
      data: responseData,
    });
  } catch (error) {
    console.error('Error fetching daily journal:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch daily journal' });
  }
});

// GET /api/journals/timeline - 时间线：日期范围内所有 daily journals（含 blocks），Logseq 式上下滚动
router.get('/timeline', async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, limit = 60 } = req.query;
    const db = getDatabase();

    const end = (endDate as string) || new Date().toISOString().split('T')[0];
    const start = (startDate as string) || (() => {
      const d = new Date(end);
      d.setDate(d.getDate() - 30);
      return d.toISOString().split('T')[0];
    })();

    const journals = db.getJournals({
      journalType: 'daily',
      startDate: start,
      endDate: end,
      limit: Number(limit),
      offset: 0,
    });

    const timeline = journals.map((j: any) => {
      const blocks = db.getBlocksByPage(j.id);
      const linkedSources = db.getJournalLinkedSources(j.id);
      const linkedHighlights = db.getJournalLinkedHighlights(j.id);
      return {
        date: j.journalDate,
        journal: {
          id: j.id,
          title: j.title,
          slug: j.slug,
          journalDate: j.journalDate,
          journalType: j.journalType,
          createdAt: j.createdAt instanceof Date ? j.createdAt.getTime() : j.createdAt,
          updatedAt: j.updatedAt instanceof Date ? j.updatedAt.getTime() : j.updatedAt,
          blocks: blocks || [],
          linkedSources: linkedSources || [],
          linkedHighlights: linkedHighlights || [],
        },
      };
    });

    res.json({ success: true, data: timeline });
  } catch (error) {
    console.error('Error fetching journal timeline:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch timeline' });
  }
});

// GET /api/journals/:id - 获取Journal详情
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const db = getDatabase();

    const journal = db.getJournal(id);
    if (!journal) {
      return res.status(404).json({ success: false, error: 'Journal not found' });
    }

    // 获取关联的Blocks
    const blocks = db.getBlocksByPage(id);
    
    // 获取关联的Sources和Highlights
    const linkedSources = db.getJournalLinkedSources(id);
    const linkedHighlights = db.getJournalLinkedHighlights(id);

    res.json({
      success: true,
      data: {
        ...journal,
        blocks,
        linkedSources,
        linkedHighlights,
      },
    });
  } catch (error) {
    console.error('Error fetching journal:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch journal' });
  }
});

// POST /api/journals - 创建Journal
router.post('/', async (req: Request, res: Response) => {
  try {
    const { title, slug, journalDate, journalType, metadata } = req.body;
    const db = getDatabase();

    if (!title || !journalDate || !journalType) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }

    const journal = db.createJournal({
      title,
      slug,
      journalDate,
      journalType,
      metadata,
    });

    res.json({ success: true, data: journal });
  } catch (error) {
    console.error('Error creating journal:', error);
    res.status(500).json({ success: false, error: 'Failed to create journal' });
  }
});

// PUT /api/journals/:id - 更新Journal
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, slug, journalDate, journalType, metadata } = req.body;
    const db = getDatabase();

    const updates: any = {};
    if (title !== undefined) updates.title = title;
    if (slug !== undefined) updates.slug = slug;
    if (journalDate !== undefined) updates.journalDate = journalDate;
    if (journalType !== undefined) updates.journalType = journalType;
    if (metadata !== undefined) updates.metadata = metadata;

    const updated = db.updatePage(id, updates);
    res.json({ success: true, data: updated });
  } catch (error) {
    console.error('Error updating journal:', error);
    res.status(500).json({ success: false, error: 'Failed to update journal' });
  }
});

// DELETE /api/journals/:id - 删除Journal
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const db = getDatabase();

    db.deletePage(id);
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting journal:', error);
    res.status(500).json({ success: false, error: 'Failed to delete journal' });
  }
});

// POST /api/journals/:id/sources - 关联Source到Journal
router.post('/:id/sources', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { sourceId } = req.body;
    const db = getDatabase();

    if (!sourceId) {
      return res.status(400).json({ success: false, error: 'Missing sourceId' });
    }

    db.linkSourceToJournal(id, sourceId);
    res.json({ success: true });
  } catch (error) {
    console.error('Error linking source to journal:', error);
    res.status(500).json({ success: false, error: 'Failed to link source' });
  }
});

// POST /api/journals/:id/highlights - 关联Highlight到Journal
router.post('/:id/highlights', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { highlightId } = req.body;
    const db = getDatabase();

    if (!highlightId) {
      return res.status(400).json({ success: false, error: 'Missing highlightId' });
    }

    db.linkHighlightToJournal(id, highlightId);
    res.json({ success: true });
  } catch (error) {
    console.error('Error linking highlight to journal:', error);
    res.status(500).json({ success: false, error: 'Failed to link highlight' });
  }
});

// DELETE /api/journals/:id/sources/:sourceId - 取消关联Source
router.delete('/:id/sources/:sourceId', async (req: Request, res: Response) => {
  try {
    const { id, sourceId } = req.params;
    const db = getDatabase();

    db.unlinkSourceFromJournal(id, sourceId);
    res.json({ success: true });
  } catch (error) {
    console.error('Error unlinking source from journal:', error);
    res.status(500).json({ success: false, error: 'Failed to unlink source' });
  }
});

// DELETE /api/journals/:id/highlights/:highlightId - 取消关联Highlight
router.delete('/:id/highlights/:highlightId', async (req: Request, res: Response) => {
  try {
    const { id, highlightId } = req.params;
    const db = getDatabase();

    db.unlinkHighlightFromJournal(id, highlightId);
    res.json({ success: true });
  } catch (error) {
    console.error('Error unlinking highlight from journal:', error);
    res.status(500).json({ success: false, error: 'Failed to unlink highlight' });
  }
});

export default router;
