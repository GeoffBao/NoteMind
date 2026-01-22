import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import Database from 'better-sqlite3';
import { TEST_DB_PATH } from './setup';
import { unlinkSync, existsSync } from 'fs';

describe('Database', () => {
  let db: Database.Database;

  beforeEach(() => {
    // 清理测试数据库
    if (existsSync(TEST_DB_PATH)) {
      unlinkSync(TEST_DB_PATH);
    }
    db = new Database(TEST_DB_PATH);
  });

  afterEach(() => {
    db.close();
    if (existsSync(TEST_DB_PATH)) {
      unlinkSync(TEST_DB_PATH);
    }
  });

  it('应该能够创建数据库连接', () => {
    expect(db).toBeDefined();
    expect(db.open).toBe(true);
  });

  it('应该能够执行 SQL 查询', () => {
    db.exec(`
      CREATE TABLE IF NOT EXISTS blocks (
        id TEXT PRIMARY KEY,
        content TEXT NOT NULL,
        created_at INTEGER NOT NULL
      );
    `);

    const result = db.prepare('SELECT name FROM sqlite_master WHERE type="table"').all();
    expect(result).toHaveLength(1);
    expect((result[0] as any).name).toBe('blocks');
  });

  it('应该能够插入和查询数据', () => {
    db.exec(`
      CREATE TABLE IF NOT EXISTS blocks (
        id TEXT PRIMARY KEY,
        content TEXT NOT NULL,
        created_at INTEGER NOT NULL
      );
    `);

    const insert = db.prepare('INSERT INTO blocks (id, content, created_at) VALUES (?, ?, ?)');
    insert.run('test-1', '测试内容', Date.now());

    const select = db.prepare('SELECT * FROM blocks WHERE id = ?');
    const result = select.get('test-1') as any;

    expect(result).toBeDefined();
    expect(result.id).toBe('test-1');
    expect(result.content).toBe('测试内容');
  });
});
