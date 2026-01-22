import Database from 'better-sqlite3';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { Block, Page, Tag, Link, Highlight, Source, Whiteboard } from '@notemind/shared';
import { getInlineSchema } from './schema-inline';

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

  // Block operations
  createBlock(block: Omit<Block, 'id' | 'createdAt' | 'updatedAt'> & { id: string }): Block {
    const now = Date.now();
    this.db
      .prepare(
        `INSERT INTO blocks (id, content, type, parent_id, page_id, order_index, metadata, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        block.id || this.generateId(),
        block.content,
        block.type,
        block.parentId,
        block.pageId,
        block.order,
        JSON.stringify(block.metadata || {}),
        now,
        now
      );

    return this.getBlock(block.id)!;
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
  createPage(page: Omit<Page, 'id' | 'createdAt' | 'updatedAt'> & { id: string }): Page {
    const now = Date.now();
    this.db
      .prepare(
        `INSERT INTO pages (id, title, slug, metadata, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(
        page.id || this.generateId(),
        page.title,
        page.slug,
        JSON.stringify(page.metadata || {}),
        now,
        now
      );

    return this.getPage(page.id)!;
  }

  getPage(id: string): Page | null {
    const row = this.db.prepare('SELECT * FROM pages WHERE id = ?').get(id) as any;
    if (!row) return null;

    return {
      id: row.id,
      title: row.title,
      slug: row.slug,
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
      metadata: row.metadata ? JSON.parse(row.metadata) : {},
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    }));
  }

  // Link operations
  createLink(link: Omit<Link, 'id' | 'createdAt'> & { id: string }): Link {
    const now = Date.now();
    this.db
      .prepare(
        `INSERT INTO links (id, source_id, target_id, source_type, target_type, created_at)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(
        link.id || this.generateId(),
        link.sourceId,
        link.targetId,
        link.sourceType,
        link.targetType,
        now
      );

    return this.getLink(link.id)!;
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

  // Utility
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  close(): void {
    this.db.close();
  }
}
