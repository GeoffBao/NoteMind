import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { NoteMindDatabase } from '../database';
import { TEST_DB_PATH } from './setup';
import { unlinkSync, existsSync } from 'fs';

describe('Database Integration Tests', () => {
  let db: NoteMindDatabase;

  beforeEach(() => {
    if (existsSync(TEST_DB_PATH)) {
      unlinkSync(TEST_DB_PATH);
    }
    db = new NoteMindDatabase(TEST_DB_PATH);
  });

  afterEach(() => {
    db.close();
    if (existsSync(TEST_DB_PATH)) {
      unlinkSync(TEST_DB_PATH);
    }
  });

  describe('Block Operations', () => {
    it('应该能够创建和查询块', () => {
      const block = db.createBlock({
        id: 'test-block-1',
        content: '测试内容',
        type: 'paragraph',
        parentId: null,
        pageId: null,
        order: 0,
      });

      expect(block).toBeDefined();
      expect(block.id).toBe('test-block-1');
      expect(block.content).toBe('测试内容');

      const retrieved = db.getBlock('test-block-1');
      expect(retrieved).toBeDefined();
      expect(retrieved?.content).toBe('测试内容');
    });

    it('应该能够更新块', () => {
      const block = db.createBlock({
        id: 'test-block-1',
        content: '原始内容',
        type: 'paragraph',
        parentId: null,
        pageId: null,
        order: 0,
      });

      const updated = db.updateBlock('test-block-1', {
        content: '更新后的内容',
      });

      expect(updated.content).toBe('更新后的内容');
      expect(updated.updatedAt.getTime()).toBeGreaterThan(
        block.updatedAt.getTime()
      );
    });

    it('应该能够删除块', () => {
      db.createBlock({
        id: 'test-block-1',
        content: '测试内容',
        type: 'paragraph',
        parentId: null,
        pageId: null,
        order: 0,
      });

      db.deleteBlock('test-block-1');
      const retrieved = db.getBlock('test-block-1');
      expect(retrieved).toBeNull();
    });
  });

  describe('Page Operations', () => {
    it('应该能够创建和查询页面', () => {
      const page = db.createPage({
        id: 'test-page-1',
        title: '测试页面',
        slug: 'test-page',
      });

      expect(page).toBeDefined();
      expect(page.title).toBe('测试页面');
      expect(page.slug).toBe('test-page');

      const retrieved = db.getPage('test-page-1');
      expect(retrieved).toBeDefined();
      expect(retrieved?.title).toBe('测试页面');

      const bySlug = db.getPageBySlug('test-page');
      expect(bySlug).toBeDefined();
      expect(bySlug?.id).toBe('test-page-1');
    });
  });

  describe('Link Operations', () => {
    it('应该能够创建和查询链接', () => {
      // 创建源和目标块
      const sourceBlock = db.createBlock({
        id: 'source-block',
        content: '源块',
        type: 'paragraph',
        parentId: null,
        pageId: null,
        order: 0,
      });

      const targetBlock = db.createBlock({
        id: 'target-block',
        content: '目标块',
        type: 'paragraph',
        parentId: null,
        pageId: null,
        order: 0,
      });

      // 创建链接
      const link = db.createLink({
        id: 'test-link-1',
        sourceId: sourceBlock.id,
        targetId: targetBlock.id,
        sourceType: 'block',
        targetType: 'block',
      });

      expect(link).toBeDefined();
      expect(link.sourceId).toBe('source-block');
      expect(link.targetId).toBe('target-block');

      // 查询链接
      const sourceLinks = db.getLinksBySource('source-block');
      expect(sourceLinks).toHaveLength(1);
      expect(sourceLinks[0].targetId).toBe('target-block');

      const targetLinks = db.getLinksByTarget('target-block');
      expect(targetLinks).toHaveLength(1);
      expect(targetLinks[0].sourceId).toBe('source-block');
    });
  });
});
