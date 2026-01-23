import Database from 'better-sqlite3';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { Block, Page, Tag, Link, Highlight, Source, Whiteboard } from '@notemind/shared';
import { getInlineSchema } from './schema-inline.js';

// ES module compatible __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export class NoteMindDatabase {
  private db: Database.Database;

  constructor(dbPath: string = ':memory:') {
    this.db = new Database(dbPath);
    this.db.pragma('journal_mode = WAL');
    this.db.pragma('foreign_keys = ON');
    this.initializeSchema();
  }

  private initializeSchema() {
    // 尝试从文件读取，如果失败则使用内联schema
    try {
      const schemaPath = join(__dirname, 'schema.sql');
      const schema = readFileSync(schemaPath, 'utf-8');
      this.db.exec(schema);
    } catch (error) {
      // 如果文件不存在，使用内联schema
      console.warn('Schema file not found, using inline schema');
      this.db.exec(getInlineSchema());
    }
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  // Block operations
  createBlock(block: Omit<Block, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): Block {
    const now = Date.now();
    const id = block.id || this.generateId();
    this.db
      .prepare(
        `INSERT INTO blocks (id, content, type, parent_id, page_id, order_index, metadata, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        id,
        block.content,
        block.type,
        block.parentId,
        block.pageId,
        block.order,
        JSON.stringify(block.metadata || {}),
        now,
        now
      );

    return this.getBlock(id)!;
  }

  getBlock(id: string): Block | null {
    const row = this.db
      .prepare('SELECT * FROM blocks WHERE id = ?')
      .get(id) as any;

    if (!row) return null;

    return {
      id: row.id,
      content: row.content,
      type: row.type,
      parentId: row.parent_id,
      pageId: row.page_id,
      order: row.order_index,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    };
  }

  getBlocksByPage(pageId: string): Block[] {
    const rows = this.db
      .prepare('SELECT * FROM blocks WHERE page_id = ? ORDER BY order_index')
      .all(pageId) as any[];

    return rows.map((row) => ({
      id: row.id,
      content: row.content,
      type: row.type,
      parentId: row.parent_id,
      pageId: row.page_id,
      order: row.order_index,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    }));
  }

  updateBlock(id: string, updates: Partial<Block>): Block {
    const setClauses: string[] = [];
    const values: any[] = [];

    if (updates.content !== undefined) {
      setClauses.push('content = ?');
      values.push(updates.content);
    }
    if (updates.type !== undefined) {
      setClauses.push('type = ?');
      values.push(updates.type);
    }
    if (updates.parentId !== undefined) {
      setClauses.push('parent_id = ?');
      values.push(updates.parentId);
    }
    if (updates.order !== undefined) {
      setClauses.push('order_index = ?');
      values.push(updates.order);
    }
    if (updates.metadata !== undefined) {
      setClauses.push('metadata = ?');
      values.push(JSON.stringify(updates.metadata));
    }

    setClauses.push('updated_at = ?');
    values.push(Date.now());
    values.push(id);

    this.db
      .prepare(`UPDATE blocks SET ${setClauses.join(', ')} WHERE id = ?`)
      .run(...values);

    return this.getBlock(id)!;
  }

  deleteBlock(id: string): void {
    this.db.prepare('DELETE FROM blocks WHERE id = ?').run(id);
  }

  // Page operations
  createPage(page: Omit<Page, 'id' | 'createdAt' | 'updatedAt'> & { id?: string; journalDate?: string; journalType?: string }): Page {
    const now = Date.now();
    const id = page.id || this.generateId();
    this.db
      .prepare(
        `INSERT INTO pages (id, title, slug, journal_date, journal_type, metadata, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        id,
        page.title,
        page.slug,
        page.journalDate || null,
        page.journalType || null,
        JSON.stringify(page.metadata || {}),
        now,
        now
      );

    return this.getPage(id)!;
  }

  getPage(id: string): Page | null {
    const row = this.db.prepare('SELECT * FROM pages WHERE id = ?').get(id) as any;
    if (!row) return null;

    return {
      id: row.id,
      title: row.title,
      slug: row.slug,
      journalDate: row.journal_date || undefined,
      journalType: row.journal_type || undefined,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    };
  }

  getPageBySlug(slug: string): Page | null {
    const row = this.db.prepare('SELECT * FROM pages WHERE slug = ?').get(slug) as any;
    if (!row) return null;

    return {
      id: row.id,
      title: row.title,
      slug: row.slug,
      journalDate: row.journal_date || undefined,
      journalType: row.journal_type || undefined,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    };
  }

  getAllPages(): Page[] {
    const rows = this.db.prepare('SELECT * FROM pages ORDER BY updated_at DESC').all() as any[];
    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      slug: row.slug,
      journalDate: row.journal_date || undefined,
      journalType: row.journal_type || undefined,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    }));
  }

  updatePage(id: string, updates: Partial<Page>): Page {
    const setClauses: string[] = [];
    const values: any[] = [];

    if (updates.title !== undefined) {
      setClauses.push('title = ?');
      values.push(updates.title);
    }
    if (updates.slug !== undefined) {
      setClauses.push('slug = ?');
      values.push(updates.slug);
    }
    if (updates.journalDate !== undefined) {
      setClauses.push('journal_date = ?');
      values.push(updates.journalDate);
    }
    if (updates.journalType !== undefined) {
      setClauses.push('journal_type = ?');
      values.push(updates.journalType);
    }
    if (updates.metadata !== undefined) {
      setClauses.push('metadata = ?');
      values.push(JSON.stringify(updates.metadata));
    }

    setClauses.push('updated_at = ?');
    values.push(Date.now());
    values.push(id);

    this.db
      .prepare(`UPDATE pages SET ${setClauses.join(', ')} WHERE id = ?`)
      .run(...values);

    return this.getPage(id)!;
  }

  deletePage(id: string): void {
    this.db.prepare('DELETE FROM pages WHERE id = ?').run(id);
  }

  // Link operations
  createLink(link: Omit<Link, 'id' | 'createdAt'> & { id?: string }): Link {
    const now = Date.now();
    const id = link.id || this.generateId();
    this.db
      .prepare(
        `INSERT INTO links (id, source_id, target_id, source_type, target_type, created_at)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(
        id,
        link.sourceId,
        link.targetId,
        link.sourceType,
        link.targetType,
        now
      );

    return this.getLink(id)!;
  }

  getLink(id: string): Link | null {
    const row = this.db.prepare('SELECT * FROM links WHERE id = ?').get(id) as any;
    if (!row) return null;

    return {
      id: row.id,
      sourceId: row.source_id,
      targetId: row.target_id,
      sourceType: row.source_type,
      targetType: row.target_type,
      createdAt: new Date(row.created_at),
    };
  }

  getLinksBySource(sourceId: string): Link[] {
    const rows = this.db
      .prepare('SELECT * FROM links WHERE source_id = ?')
      .all(sourceId) as any[];

    return rows.map((row) => ({
      id: row.id,
      sourceId: row.source_id,
      targetId: row.target_id,
      sourceType: row.source_type,
      targetType: row.target_type,
      createdAt: new Date(row.created_at),
    }));
  }

  getLinksByTarget(targetId: string): Link[] {
    const rows = this.db
      .prepare('SELECT * FROM links WHERE target_id = ?')
      .all(targetId) as any[];

    return rows.map((row) => ({
      id: row.id,
      sourceId: row.source_id,
      targetId: row.target_id,
      sourceType: row.source_type,
      targetType: row.target_type,
      createdAt: new Date(row.created_at),
    }));
  }

  getAllLinks(params: { limit?: number; offset?: number } = {}): Link[] {
    const limit = params.limit ?? 500;
    const offset = params.offset ?? 0;
    const rows = this.db
      .prepare('SELECT * FROM links ORDER BY created_at DESC LIMIT ? OFFSET ?')
      .all(limit, offset) as any[];
    return rows.map((row) => ({
      id: row.id,
      sourceId: row.source_id,
      targetId: row.target_id,
      sourceType: row.source_type,
      targetType: row.target_type,
      createdAt: new Date(row.created_at),
    }));
  }

  // Content Cards operations (Library)
  createContentCard(data: {
    sourceId: string;
    title: string;
    excerpt?: string;
    imageUrl?: string;
    sourceType: string;
    readTime?: number;
    status?: 'inbox' | 'later' | 'archive';
    metadata?: any;
  }) {
    const now = Date.now();
    const id = this.generateId();
    this.db
      .prepare(
        `INSERT INTO content_cards (id, source_id, title, excerpt, image_url, source_type, read_time, status, metadata, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        id,
        data.sourceId,
        data.title,
        data.excerpt || '',
        data.imageUrl || '',
        data.sourceType,
        data.readTime || 0,
        data.status || 'inbox',
        JSON.stringify(data.metadata || {}),
        now,
        now
      );
    return this.getContentCard(id);
  }

  getContentCard(id: string): any {
    const row = this.db.prepare('SELECT * FROM content_cards WHERE id = ?').get(id) as any;
    if (!row) return null;
    return {
      id: row.id,
      sourceId: row.source_id,
      title: row.title,
      excerpt: row.excerpt,
      imageUrl: row.image_url,
      sourceType: row.source_type,
      readTime: row.read_time,
      status: row.status,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  getContentCards(params: { status?: string; limit?: number; offset?: number }): any[] {
    let query = 'SELECT * FROM content_cards';
    const conditions: string[] = [];
    const values: any[] = [];

    if (params.status) {
      conditions.push('status = ?');
      values.push(params.status);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    values.push(params.limit || 50, params.offset || 0);

    const rows = this.db.prepare(query).all(...values) as any[];
    return rows.map((row) => ({
      id: row.id,
      sourceId: row.source_id,
      title: row.title,
      excerpt: row.excerpt,
      imageUrl: row.image_url,
      sourceType: row.source_type,
      readTime: row.read_time,
      status: row.status,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  }

  updateContentCardStatus(id: string, status: 'inbox' | 'later' | 'archive'): void {
    this.db
      .prepare('UPDATE content_cards SET status = ?, updated_at = ? WHERE id = ?')
      .run(status, Date.now(), id);
  }

  /** Add inbox item from URL: create source + content card. No auto-tag. */
  addContentFromUrl(
    url: string,
    opts?: { title?: string; excerpt?: string; imageUrl?: string; sourceType?: string }
  ): any {
    const u = (url || '').toLowerCase();
    let type: 'article' | 'video' | 'youtube' = 'article';
    if (u.includes('youtube.com') || u.includes('youtu.be')) type = 'youtube';
    else if (u.includes('vimeo.com') || u.includes('video')) type = 'video';

    const sourceType = opts?.sourceType ?? (type === 'youtube' ? 'youtube' : type === 'video' ? 'video' : 'article');
    let title = opts?.title;
    if (!title) {
      try {
        title = new URL(url).hostname.replace(/^www\./, '') || 'Untitled';
      } catch {
        title = 'Untitled';
      }
    }

    const source = this.createSource({
      type: type === 'youtube' ? 'youtube' : type === 'video' ? 'video' : 'article',
      title,
      url,
      metadata: { sourceType },
    });

    const card = this.createContentCard({
      sourceId: source.id,
      title,
      excerpt: opts?.excerpt || '',
      imageUrl: opts?.imageUrl || '',
      sourceType,
      readTime: 0,
      status: 'inbox',
    });
    return card;
  }

  // RSS Feeds operations
  createRssFeed(data: { name: string; url: string; iconColor?: string; metadata?: any }) {
    const now = Date.now();
    const id = this.generateId();
    this.db
      .prepare(
        `INSERT INTO rss_feeds (id, name, url, icon_color, metadata, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        id,
        data.name,
        data.url,
        data.iconColor || 'gray',
        JSON.stringify(data.metadata || {}),
        now,
        now
      );
    return this.getRssFeed(id);
  }

  getRssFeed(id: string): any {
    const row = this.db.prepare('SELECT * FROM rss_feeds WHERE id = ?').get(id) as any;
    if (!row) return null;
    return {
      id: row.id,
      name: row.name,
      url: row.url,
      iconColor: row.icon_color,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  getAllRssFeeds(): any[] {
    const rows = this.db.prepare('SELECT * FROM rss_feeds ORDER BY name').all() as any[];
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      url: row.url,
      iconColor: row.icon_color,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  }

  // Highlights operations
  createHighlight(data: {
    sourceId: string;
    text: string;
    position: number;
    note?: string;
  }): Highlight {
    const now = Date.now();
    const id = this.generateId();
    this.db
      .prepare(
        `INSERT INTO highlights (id, source_id, text, position, note, created_at)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(id, data.sourceId, data.text, data.position, data.note || null, now);

    return {
      id,
      sourceId: data.sourceId,
      text: data.text,
      position: data.position,
      note: data.note,
      createdAt: new Date(now),
    };
  }

  getHighlight(id: string): Highlight | null {
    const row = this.db.prepare('SELECT * FROM highlights WHERE id = ?').get(id) as any;
    if (!row) return null;
    return {
      id: row.id,
      sourceId: row.source_id,
      text: row.text,
      position: row.position,
      note: row.note,
      createdAt: new Date(row.created_at),
    };
  }

  getHighlightsBySource(sourceId: string): Highlight[] {
    const rows = this.db
      .prepare('SELECT * FROM highlights WHERE source_id = ? ORDER BY position')
      .all(sourceId) as any[];
    return rows.map((row) => ({
      id: row.id,
      sourceId: row.source_id,
      text: row.text,
      position: row.position,
      note: row.note,
      createdAt: new Date(row.created_at),
    }));
  }

  // Sources operations
  createSource(data: {
    type: 'article' | 'video' | 'pdf' | 'rss' | 'twitter' | 'youtube';
    title: string;
    url?: string;
    content?: string;
    metadata?: any;
  }): Source {
    const now = Date.now();
    const id = this.generateId();
    this.db
      .prepare(
        `INSERT INTO sources (id, type, title, url, content, metadata, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        id,
        data.type,
        data.title,
        data.url || null,
        data.content || null,
        JSON.stringify(data.metadata || {}),
        now,
        now
      );

    return this.getSource(id)!;
  }

  getSource(id: string): Source | null {
    const row = this.db.prepare('SELECT * FROM sources WHERE id = ?').get(id) as any;
    if (!row) return null;
    return {
      id: row.id,
      type: row.type as any,
      title: row.title,
      url: row.url,
      content: row.content,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    };
  }

  getAllSources(params: { limit?: number; offset?: number } = {}): Source[] {
    const limit = params.limit ?? 200;
    const offset = params.offset ?? 0;
    const rows = this.db
      .prepare('SELECT * FROM sources ORDER BY updated_at DESC LIMIT ? OFFSET ?')
      .all(limit, offset) as any[];
    return rows.map((row) => ({
      id: row.id,
      type: row.type as any,
      title: row.title,
      url: row.url,
      content: row.content,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    }));
  }

  // Daily Review operations
  createDailyReview(data: {
    highlightId: string;
    reviewDate: string; // YYYY-MM-DD
    status?: 'pending' | 'reviewed' | 'discarded' | 'kept';
    easeFactor?: number;
    intervalDays?: number;
    repetitionCount?: number;
  }) {
    const now = Date.now();
    const id = this.generateId();
    this.db
      .prepare(
        `INSERT INTO daily_reviews (id, highlight_id, review_date, status, ease_factor, interval_days, repetition_count, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        id,
        data.highlightId,
        data.reviewDate,
        data.status || 'pending',
        data.easeFactor || 2.5,
        data.intervalDays || 1,
        data.repetitionCount || 0,
        now
      );
    return this.getDailyReview(id);
  }

  getDailyReview(id: string): any {
    const row = this.db.prepare('SELECT * FROM daily_reviews WHERE id = ?').get(id) as any;
    if (!row) return null;
    return {
      id: row.id,
      highlightId: row.highlight_id,
      reviewDate: row.review_date,
      status: row.status,
      reviewedAt: row.reviewed_at ? new Date(row.reviewed_at) : null,
      nextReviewDate: row.next_review_date,
      easeFactor: row.ease_factor,
      intervalDays: row.interval_days,
      repetitionCount: row.repetition_count,
      createdAt: new Date(row.created_at),
    };
  }

  getDailyReviewsByDate(date: string): any[] {
    const rows = this.db
      .prepare(
        `SELECT dr.*, h.text, h.source_id, s.title as source_title, s.metadata as source_metadata
         FROM daily_reviews dr
         JOIN highlights h ON dr.highlight_id = h.id
         LEFT JOIN sources s ON h.source_id = s.id
         WHERE dr.review_date = ? AND dr.status = 'pending'
         ORDER BY dr.created_at`
      )
      .all(date) as any[];

    return rows.map((row) => ({
      id: row.id,
      highlightId: row.highlight_id,
      highlight: {
        id: row.highlight_id,
        text: row.text,
        source: {
          id: row.source_id,
          title: row.source_title || 'Unknown',
          author: row.source_metadata ? JSON.parse(row.source_metadata).author : 'Unknown',
          chapter: row.source_metadata ? JSON.parse(row.source_metadata).chapter : '',
          coverImage: row.source_metadata ? JSON.parse(row.source_metadata).coverImage : '',
        },
      },
      reviewDate: row.review_date,
      status: row.status,
      repetitionCount: row.repetition_count,
      intervalDays: row.interval_days,
    }));
  }

  updateDailyReview(id: string, updates: {
    status?: 'pending' | 'reviewed' | 'discarded' | 'kept';
    reviewedAt?: number;
    nextReviewDate?: string;
    easeFactor?: number;
    intervalDays?: number;
    repetitionCount?: number;
  }) {
    const setClauses: string[] = [];
    const values: any[] = [];

    if (updates.status !== undefined) {
      setClauses.push('status = ?');
      values.push(updates.status);
    }
    if (updates.reviewedAt !== undefined) {
      setClauses.push('reviewed_at = ?');
      values.push(updates.reviewedAt);
    }
    if (updates.nextReviewDate !== undefined) {
      setClauses.push('next_review_date = ?');
      values.push(updates.nextReviewDate);
    }
    if (updates.easeFactor !== undefined) {
      setClauses.push('ease_factor = ?');
      values.push(updates.easeFactor);
    }
    if (updates.intervalDays !== undefined) {
      setClauses.push('interval_days = ?');
      values.push(updates.intervalDays);
    }
    if (updates.repetitionCount !== undefined) {
      setClauses.push('repetition_count = ?');
      values.push(updates.repetitionCount);
    }

    if (setClauses.length === 0) return;

    values.push(id);
    this.db
      .prepare(`UPDATE daily_reviews SET ${setClauses.join(', ')} WHERE id = ?`)
      .run(...values);
  }

  // User Stats operations
  getUserStats(userId: string = 'default'): any {
    const row = this.db.prepare('SELECT * FROM user_stats WHERE id = ?').get(userId) as any;
    if (!row) {
      // 创建默认统计
      const now = Date.now();
      this.db
        .prepare(
          `INSERT INTO user_stats (id, user_id, total_highlights, current_streak, last_review_date, updated_at)
           VALUES (?, ?, 0, 0, NULL, ?)`
        )
        .run(userId, userId, now);
      return {
        id: userId,
        userId,
        totalHighlights: 0,
        currentStreak: 0,
        lastReviewDate: null,
        metadata: {},
        updatedAt: now,
      };
    }
    return {
      id: row.id,
      userId: row.user_id,
      totalHighlights: row.total_highlights,
      currentStreak: row.current_streak,
      lastReviewDate: row.last_review_date,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      updatedAt: row.updated_at,
    };
  }

  updateUserStats(userId: string = 'default', updates: {
    totalHighlights?: number;
    currentStreak?: number;
    lastReviewDate?: string;
    metadata?: any;
  }) {
    const setClauses: string[] = [];
    const values: any[] = [];

    if (updates.totalHighlights !== undefined) {
      setClauses.push('total_highlights = ?');
      values.push(updates.totalHighlights);
    }
    if (updates.currentStreak !== undefined) {
      setClauses.push('current_streak = ?');
      values.push(updates.currentStreak);
    }
    if (updates.lastReviewDate !== undefined) {
      setClauses.push('last_review_date = ?');
      values.push(updates.lastReviewDate);
    }
    if (updates.metadata !== undefined) {
      setClauses.push('metadata = ?');
      values.push(JSON.stringify(updates.metadata));
    }

    setClauses.push('updated_at = ?');
    values.push(Date.now());
    values.push(userId);

    this.db
      .prepare(`UPDATE user_stats SET ${setClauses.join(', ')} WHERE id = ?`)
      .run(...values);
  }

  // AI Summary operations
  createAISummary(data: {
    sourceId: string;
    summaryText: string;
    model?: string;
  }) {
    const now = Date.now();
    const id = this.generateId();
    this.db
      .prepare(
        `INSERT INTO ai_summaries (id, source_id, summary_text, model, created_at)
         VALUES (?, ?, ?, ?, ?)`
      )
      .run(id, data.sourceId, data.summaryText, data.model || 'gpt-4', now);
    return {
      id,
      sourceId: data.sourceId,
      summaryText: data.summaryText,
      model: data.model || 'gpt-4',
      createdAt: now,
    };
  }

  getAISummary(sourceId: string): any {
    const row = this.db
      .prepare('SELECT * FROM ai_summaries WHERE source_id = ? ORDER BY created_at DESC LIMIT 1')
      .get(sourceId) as any;
    if (!row) return null;
    return {
      id: row.id,
      sourceId: row.source_id,
      summaryText: row.summary_text,
      model: row.model,
      createdAt: row.created_at,
    };
  }

  // Journal operations
  createJournal(data: {
    title: string;
    slug?: string;
    journalDate: string; // YYYY-MM-DD
    journalType: 'daily' | 'weekly' | 'project' | 'custom';
    metadata?: any;
  }): Page {
    const now = Date.now();
    const id = this.generateId();
    const slug = data.slug || `journal-${data.journalDate}`;
    
    this.db
      .prepare(
        `INSERT INTO pages (id, title, slug, journal_date, journal_type, metadata, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        id,
        data.title,
        slug,
        data.journalDate,
        data.journalType,
        JSON.stringify(data.metadata || {}),
        now,
        now
      );

    return this.getPage(id)!;
  }

  getJournal(id: string): any {
    const row = this.db.prepare('SELECT * FROM pages WHERE id = ?').get(id) as any;
    if (!row) return null;

    const page: Page = {
      id: row.id,
      title: row.title,
      slug: row.slug,
      journalDate: row.journal_date || undefined,
      journalType: (row.journal_type as any) || undefined,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    };

    // 获取关联的Sources
    const sourceRows = this.db
      .prepare('SELECT source_id FROM journal_sources WHERE journal_id = ?')
      .all(id) as any[];
    const linkedSourceIds = sourceRows.map((row) => row.source_id);

    // 获取关联的Highlights
    const highlightRows = this.db
      .prepare('SELECT highlight_id FROM journal_highlights WHERE journal_id = ?')
      .all(id) as any[];
    const linkedHighlightIds = highlightRows.map((row) => row.highlight_id);

    return {
      ...page,
      journalDate: row.journal_date || undefined,
      journalType: row.journal_type || undefined,
      linkedSourceIds,
      linkedHighlightIds,
    };
  }

  getJournals(params: {
    journalType?: 'daily' | 'weekly' | 'project' | 'custom';
    startDate?: string; // YYYY-MM-DD
    endDate?: string; // YYYY-MM-DD
    limit?: number;
    offset?: number;
  }): any[] {
    let query = 'SELECT * FROM pages WHERE journal_date IS NOT NULL';
    const conditions: string[] = [];
    const values: any[] = [];

    if (params.journalType) {
      conditions.push('journal_type = ?');
      values.push(params.journalType);
    }
    if (params.startDate) {
      conditions.push('journal_date >= ?');
      values.push(params.startDate);
    }
    if (params.endDate) {
      conditions.push('journal_date <= ?');
      values.push(params.endDate);
    }

    if (conditions.length > 0) {
      query += ' AND ' + conditions.join(' AND ');
    }

    query += ' ORDER BY journal_date DESC, created_at DESC LIMIT ? OFFSET ?';
    values.push(params.limit || 50, params.offset || 0);

    const rows = this.db.prepare(query).all(...values) as any[];
    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      slug: row.slug,
      journalDate: row.journal_date,
      journalType: row.journal_type,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    }));
  }

  getDailyJournal(date: string): any {
    const row = this.db
      .prepare('SELECT * FROM pages WHERE journal_date = ? AND journal_type = ?')
      .get(date, 'daily') as any;
    
    if (!row) return null;

    return this.getJournal(row.id);
  }

  linkSourceToJournal(journalId: string, sourceId: string): void {
    const now = Date.now();
    this.db
      .prepare('INSERT OR IGNORE INTO journal_sources (journal_id, source_id, created_at) VALUES (?, ?, ?)')
      .run(journalId, sourceId, now);
  }

  linkHighlightToJournal(journalId: string, highlightId: string): void {
    const now = Date.now();
    this.db
      .prepare('INSERT OR IGNORE INTO journal_highlights (journal_id, highlight_id, created_at) VALUES (?, ?, ?)')
      .run(journalId, highlightId, now);
  }

  unlinkSourceFromJournal(journalId: string, sourceId: string): void {
    this.db
      .prepare('DELETE FROM journal_sources WHERE journal_id = ? AND source_id = ?')
      .run(journalId, sourceId);
  }

  unlinkHighlightFromJournal(journalId: string, highlightId: string): void {
    this.db
      .prepare('DELETE FROM journal_highlights WHERE journal_id = ? AND highlight_id = ?')
      .run(journalId, highlightId);
  }

  getJournalLinkedSources(journalId: string): Source[] {
    const rows = this.db
      .prepare(
        `SELECT s.* FROM sources s
         JOIN journal_sources js ON s.id = js.source_id
         WHERE js.journal_id = ?`
      )
      .all(journalId) as any[];

    return rows.map((row) => ({
      id: row.id,
      type: row.type as any,
      title: row.title,
      url: row.url,
      content: row.content,
      thumbnailUrl: row.thumbnail_url,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    }));
  }

  getJournalLinkedHighlights(journalId: string): Highlight[] {
    const rows = this.db
      .prepare(
        `SELECT h.* FROM highlights h
         JOIN journal_highlights jh ON h.id = jh.highlight_id
         WHERE jh.journal_id = ?`
      )
      .all(journalId) as any[];

    return rows.map((row) => ({
      id: row.id,
      sourceId: row.source_id,
      text: row.text,
      position: row.position,
      note: row.note,
      createdAt: new Date(row.created_at),
    }));
  }

  getAllNotes(params: { limit?: number; offset?: number } = {}): any[] {
    const limit = params.limit ?? 100;
    const offset = params.offset ?? 0;
    const rows = this.db
      .prepare('SELECT * FROM notes ORDER BY updated_at DESC LIMIT ? OFFSET ?')
      .all(limit, offset) as any[];
    return rows.map((row) => ({
      id: row.id,
      type: row.type,
      title: row.title,
      content: row.content,
      thumbnailUrl: row.thumbnail_url,
      excerpt: row.excerpt,
      boardId: row.board_id,
      sourceId: row.source_id,
      linkedNoteIds: row.linked_note_ids ? JSON.parse(row.linked_note_ids) : [],
      tags: row.tags ? JSON.parse(row.tags) : [],
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  }

  getAllCreations(params: { limit?: number; offset?: number } = {}): any[] {
    const limit = params.limit ?? 100;
    const offset = params.offset ?? 0;
    const rows = this.db
      .prepare('SELECT * FROM creations ORDER BY updated_at DESC LIMIT ? OFFSET ?')
      .all(limit, offset) as any[];
    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      type: row.type,
      outline: row.outline ? JSON.parse(row.outline) : { mainIdeas: [], supportingDetails: [] },
      boardId: row.board_id,
      status: row.status,
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  }

  // Task operations (Craft-style: Inbox / Today / Upcoming / All)
  createTask(data: { title: string; dueDate?: string | null; completed?: boolean; metadata?: any }): any {
    const now = Date.now();
    const id = this.generateId();
    this.db
      .prepare(
        `INSERT INTO tasks (id, title, due_date, completed, metadata, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        id,
        data.title,
        data.dueDate ?? null,
        data.completed ? 1 : 0,
        JSON.stringify(data.metadata ?? {}),
        now,
        now
      );
    return this.getTask(id);
  }

  getTask(id: string): any {
    const row = this.db.prepare('SELECT * FROM tasks WHERE id = ?').get(id) as any;
    if (!row) return null;
    return {
      id: row.id,
      title: row.title,
      dueDate: row.due_date,
      completed: Boolean(row.completed),
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  getTasks(params: {
    filter?: 'inbox' | 'today' | 'upcoming' | 'all';
    includeCompleted?: boolean;
    limit?: number;
    offset?: number;
  } = {}): any[] {
    const { filter = 'all', includeCompleted = false, limit = 200, offset = 0 } = params;
    const today = new Date().toISOString().split('T')[0];

    let query = 'SELECT * FROM tasks WHERE 1=1';
    const values: any[] = [];

    if (!includeCompleted) {
      query += ' AND completed = 0';
    }
    if (filter === 'inbox') {
      query += ' AND due_date IS NULL';
    } else if (filter === 'today') {
      query += ' AND due_date = ?';
      values.push(today);
    } else if (filter === 'upcoming') {
      query += ' AND due_date > ?';
      values.push(today);
    }
    query += ' ORDER BY due_date ASC, created_at DESC LIMIT ? OFFSET ?';
    values.push(limit, offset);

    const rows = this.db.prepare(query).all(...values) as any[];
    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      dueDate: row.due_date,
      completed: Boolean(row.completed),
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  }

  updateTask(id: string, updates: { title?: string; dueDate?: string | null; completed?: boolean; metadata?: any }): any {
    const t = this.getTask(id);
    if (!t) return null;
    const setClauses: string[] = [];
    const values: any[] = [];
    if (updates.title !== undefined) {
      setClauses.push('title = ?');
      values.push(updates.title);
    }
    if (updates.dueDate !== undefined) {
      setClauses.push('due_date = ?');
      values.push(updates.dueDate);
    }
    if (updates.completed !== undefined) {
      setClauses.push('completed = ?');
      values.push(updates.completed ? 1 : 0);
    }
    if (updates.metadata !== undefined) {
      setClauses.push('metadata = ?');
      values.push(JSON.stringify(updates.metadata));
    }
    if (setClauses.length === 0) return t;
    setClauses.push('updated_at = ?');
    values.push(Date.now(), id);
    this.db.prepare(`UPDATE tasks SET ${setClauses.join(', ')} WHERE id = ?`).run(...values);
    return this.getTask(id);
  }

  deleteTask(id: string): void {
    this.db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
  }

  close(): void {
    this.db.close();
  }
}
