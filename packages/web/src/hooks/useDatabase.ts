import { useState, useEffect } from 'react';
import { Block, Page, Link } from '@notemind/shared';

// 临时内存存储（实际应该连接SQLite）
let memoryStore: {
  pages: Page[];
  blocks: Block[];
  links: Link[];
} = {
  pages: [],
  blocks: [],
  links: [],
};

export function useDatabase() {
  const [pages, setPages] = useState<Page[]>(memoryStore.pages);
  const [blocks, setBlocks] = useState<Block[]>(memoryStore.blocks);
  const [links, setLinks] = useState<Link[]>(memoryStore.links);

  // 同步到内存存储
  useEffect(() => {
    memoryStore.pages = pages;
  }, [pages]);

  useEffect(() => {
    memoryStore.blocks = blocks;
  }, [blocks]);

  useEffect(() => {
    memoryStore.links = links;
  }, [links]);

  const createPage = (page: Omit<Page, 'id' | 'createdAt' | 'updatedAt'> & { id: string }) => {
    const newPage: Page = {
      ...page,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setPages((prev) => [...prev, newPage]);
    return newPage;
  };

  const updatePage = (id: string, updates: Partial<Page>) => {
    setPages((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates, updatedAt: new Date() } : p))
    );
  };

  const deletePage = (id: string) => {
    setPages((prev) => prev.filter((p) => p.id !== id));
    setBlocks((prev) => prev.filter((b) => b.pageId !== id));
  };

  const createBlock = (block: Omit<Block, 'id' | 'createdAt' | 'updatedAt'> & { id: string }) => {
    const newBlock: Block = {
      ...block,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setBlocks((prev) => [...prev, newBlock]);
    return newBlock;
  };

  const updateBlock = (id: string, updates: Partial<Block>) => {
    setBlocks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...updates, updatedAt: new Date() } : b))
    );
  };

  const deleteBlock = (id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
  };

  const createLink = (link: Omit<Link, 'id' | 'createdAt'> & { id: string }) => {
    const newLink: Link = {
      ...link,
      createdAt: new Date(),
    };
    setLinks((prev) => [...prev, newLink]);
    return newLink;
  };

  const getBlocksByPage = (pageId: string) => {
    return blocks.filter((b) => b.pageId === pageId);
  };

  const getLinksByPage = (pageId: string) => {
    return links.filter(
      (l) => (l.sourceType === 'page' && l.sourceId === pageId) ||
             (l.targetType === 'page' && l.targetId === pageId)
    );
  };

  return {
    pages,
    blocks,
    links,
    createPage,
    updatePage,
    deletePage,
    createBlock,
    updateBlock,
    deleteBlock,
    createLink,
    getBlocksByPage,
    getLinksByPage,
  };
}
