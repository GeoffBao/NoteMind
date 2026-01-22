/**
 * Whiteboard API
 * Heptabase-style whiteboard: cards = sources (Library + Journals) + notes + creations
 */

import { Router, type Request, type Response } from 'express';
import { getDatabase } from '../db.js';

export interface WhiteboardCard {
  id: string;
  type: 'source' | 'note' | 'creation';
  subType?: string; // 'journal' | 'article' | 'video' | 'atomic' | 'fleeting' | 'synthesis' | 'article' | 'video' | 'presentation' | 'book'
  title: string;
  excerpt?: string;
  thumbnailUrl?: string;
  payload?: Record<string, unknown>; // sourceType, journalDate, noteType, creationStatus, etc.
  createdAt: number;
  updatedAt: number;
}

const router = Router();

// GET /api/whiteboard/cards – aggregate sources (library + journals), notes, creations
router.get('/cards', async (req: Request, res: Response) => {
  try {
    const db = getDatabase();
    const limit = Math.min(Number(req.query.limit) || 80, 200);
    const cards: WhiteboardCard[] = [];

    // 1. Library content (content_cards) → source cards
    try {
      const contentCards = db.getContentCards({ status: 'inbox', limit: 50, offset: 0 });
      for (const c of contentCards) {
        cards.push({
          id: c.id,
          type: 'source',
          subType: c.sourceType || 'article',
          title: c.title,
          excerpt: c.excerpt,
          thumbnailUrl: c.imageUrl,
          payload: { sourceId: c.sourceId, readTime: c.readTime },
          createdAt: typeof c.createdAt === 'number' ? c.createdAt : (c.createdAt as Date).getTime(),
          updatedAt: typeof c.updatedAt === 'number' ? c.updatedAt : (c.updatedAt as Date).getTime(),
        });
      }
    } catch (e) {
      console.warn('[whiteboard] getContentCards failed:', e);
    }

    // 2. Journals (pages with journal_date) → source cards (journal as source per SN(A)CK)
    try {
      const journals = db.getJournals({ limit: 50, offset: 0 });
      for (const j of journals) {
        const ts = (v: Date | number) => (v instanceof Date ? v.getTime() : (v as number));
        cards.push({
          id: j.id,
          type: 'source',
          subType: 'journal',
          title: j.title || `Journal ${j.journalDate}`,
          excerpt: j.journalDate ? `Journal · ${j.journalDate}` : undefined,
          payload: { journalDate: j.journalDate, journalType: j.journalType, slug: j.slug },
          createdAt: ts(j.createdAt),
          updatedAt: ts(j.updatedAt),
        });
      }
    } catch (e) {
      console.warn('[whiteboard] getJournals failed:', e);
    }

    // 3. Notes → note cards
    try {
      const notes = db.getAllNotes({ limit: 50, offset: 0 });
      for (const n of notes) {
        const ts = (v: Date | number) => (v instanceof Date ? v.getTime() : (v as number));
        cards.push({
          id: n.id,
          type: 'note',
          subType: n.type,
          title: n.title || n.excerpt || n.content?.slice(0, 80) || 'Untitled note',
          excerpt: n.excerpt || (typeof n.content === 'string' ? n.content.slice(0, 160) : undefined),
          thumbnailUrl: n.thumbnailUrl,
          payload: { noteType: n.type, boardId: n.boardId, sourceId: n.sourceId },
          createdAt: ts(n.createdAt),
          updatedAt: ts(n.updatedAt),
        });
      }
    } catch (e) {
      console.warn('[whiteboard] getAllNotes failed:', e);
    }

    // 4. Creations → creation cards
    try {
      const creations = db.getAllCreations({ limit: 50, offset: 0 });
      for (const c of creations) {
        const ts = (v: Date | number) => (v instanceof Date ? v.getTime() : (v as number));
        cards.push({
          id: c.id,
          type: 'creation',
          subType: c.type,
          title: c.title,
          excerpt: c.outline?.mainIdeas?.[0] || undefined,
          payload: { status: c.status, boardId: c.boardId },
          createdAt: ts(c.createdAt),
          updatedAt: ts(c.updatedAt),
        });
      }
    } catch (e) {
      console.warn('[whiteboard] getAllCreations failed:', e);
    }

    // Sort by updatedAt desc, then take limit
    cards.sort((a, b) => b.updatedAt - a.updatedAt);
    const result = cards.slice(0, limit);

    res.json({ success: true, data: result });
  } catch (error) {
    console.error('[whiteboard] /cards error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch whiteboard cards' });
  }
});

export default router;
