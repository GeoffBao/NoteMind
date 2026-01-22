/**
 * Knowledge Graph API
 * Nodes: journals (optional), notes (optional), sources, creations.
 * Edges: note→source, creation→note, creation→source, journal→source; explicit links when both ends in set.
 */

import { Router, type Request, type Response } from 'express';
import { getDatabase } from '../db.js';
import type { GraphNode, GraphEdge } from '@notemind/shared';

export interface GraphApiResponse {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

const router = Router();

// GET /api/graph?includeJournals=1&includeNotes=1
router.get('/', async (req: Request, res: Response) => {
  try {
    const includeJournals = req.query.includeJournals === '1' || req.query.includeJournals === 'true';
    const includeNotes = req.query.includeNotes === '1' || req.query.includeNotes === 'true';
    const db = getDatabase();
    const nodes: GraphNode[] = [];
    const nodeIds = new Set<string>();
    const edges: GraphEdge[] = [];
    const edgeSet = new Set<string>();

    function addNode(id: string, label: string, type: GraphNode['type']) {
      if (nodeIds.has(id)) return;
      nodeIds.add(id);
      nodes.push({ id, label, type });
    }

    function addEdge(source: string, target: string) {
      if (source === target) return;
      const key = [source, target].sort().join('|');
      if (edgeSet.has(key)) return;
      edgeSet.add(key);
      edges.push({ source, target, value: 1 });
    }

    // 1. Sources (always)
    try {
      const sources = db.getAllSources({ limit: 200, offset: 0 });
      for (const s of sources) {
        addNode(s.id, s.title || 'Untitled source', 'source');
      }
    } catch (e) {
      console.warn('[graph] getAllSources failed:', e);
    }

    // 2. Creations (always) + creation→source; creation→note only when includeNotes
    try {
      const creations = db.getAllCreations({ limit: 200, offset: 0 });
      for (const c of creations) {
        addNode(c.id, c.title || 'Untitled creation', 'creation');
        const outline = c.outline as { supportingDetails?: Array<{ notes?: string[]; sources?: string[] }> } | undefined;
        const details = outline?.supportingDetails ?? [];
        for (const d of details) {
          if (includeNotes) {
            for (const nid of d.notes ?? []) {
              addEdge(c.id, nid);
            }
          }
          for (const sid of d.sources ?? []) {
            addEdge(c.id, sid);
          }
        }
      }
    } catch (e) {
      console.warn('[graph] getAllCreations failed:', e);
    }

    // 3. Notes (optional)
    if (includeNotes) {
      try {
        const notes = db.getAllNotes({ limit: 200, offset: 0 });
        for (const n of notes) {
          addNode(n.id, n.title || n.excerpt || (typeof n.content === 'string' ? n.content.slice(0, 60) : '') || 'Untitled note', 'note');
          if (n.sourceId) {
            addEdge(n.id, n.sourceId);
          }
        }
      } catch (e) {
        console.warn('[graph] getAllNotes failed:', e);
      }
    }

    // 4. Journals (optional) + journal→source
    if (includeJournals) {
      try {
        const journals = db.getJournals({ limit: 200, offset: 0 });
        for (const j of journals) {
          addNode(j.id, j.title || `Journal ${j.journalDate}`, 'journal');
          const linked = db.getJournalLinkedSources(j.id);
          for (const s of linked) {
            addNode(s.id, s.title || 'Untitled source', 'source');
            addEdge(j.id, s.id);
          }
        }
      } catch (e) {
        console.warn('[graph] getJournals failed:', e);
      }
    }

    // 5. Explicit links (only when both endpoints in node set)
    try {
      const links = db.getAllLinks({ limit: 500, offset: 0 });
      for (const l of links) {
        if (nodeIds.has(l.sourceId) && nodeIds.has(l.targetId)) {
          addEdge(l.sourceId, l.targetId);
        }
      }
    } catch (e) {
      console.warn('[graph] getAllLinks failed:', e);
    }

    res.json({ success: true, data: { nodes, edges } });
  } catch (error) {
    console.error('[graph] error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch graph' });
  }
});

export default router;
