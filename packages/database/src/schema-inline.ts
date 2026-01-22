/**
 * 内联SQL schema
 * 当schema.sql文件不可用时使用
 */

export function getInlineSchema(): string {
  return `
-- NoteMind Database Schema
-- SQLite with JSONB support (via JSON1 extension)

-- Blocks table: 核心内容块
CREATE TABLE IF NOT EXISTS blocks (
  id TEXT PRIMARY KEY,
  content TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'paragraph',
  parent_id TEXT,
  page_id TEXT NOT NULL,
  order_index INTEGER NOT NULL DEFAULT 0,
  metadata TEXT, -- JSON
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (parent_id) REFERENCES blocks(id) ON DELETE CASCADE,
  FOREIGN KEY (page_id) REFERENCES pages(id) ON DELETE CASCADE
);

-- Pages table: 页面（类似Logseq）
CREATE TABLE IF NOT EXISTS pages (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  metadata TEXT, -- JSON
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

-- Tags table: 标签（Tana supertag风格）
CREATE TABLE IF NOT EXISTS tags (
  id TEXT PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  color TEXT,
  parent_id TEXT,
  metadata TEXT, -- JSON
  created_at INTEGER NOT NULL,
  FOREIGN KEY (parent_id) REFERENCES tags(id) ON DELETE SET NULL
);

-- Block-Tag relationships
CREATE TABLE IF NOT EXISTS block_tags (
  block_id TEXT NOT NULL,
  tag_id TEXT NOT NULL,
  PRIMARY KEY (block_id, tag_id),
  FOREIGN KEY (block_id) REFERENCES blocks(id) ON DELETE CASCADE,
  FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
);

-- Links table: 双向链接
CREATE TABLE IF NOT EXISTS links (
  id TEXT PRIMARY KEY,
  source_id TEXT NOT NULL,
  target_id TEXT NOT NULL,
  source_type TEXT NOT NULL CHECK (source_type IN ('block', 'page')),
  target_type TEXT NOT NULL CHECK (target_type IN ('block', 'page')),
  created_at INTEGER NOT NULL,
  FOREIGN KEY (source_id) REFERENCES blocks(id) ON DELETE CASCADE,
  FOREIGN KEY (target_id) REFERENCES blocks(id) ON DELETE CASCADE
);

-- Highlights table: 高亮（Readwise风格）
CREATE TABLE IF NOT EXISTS highlights (
  id TEXT PRIMARY KEY,
  source_id TEXT NOT NULL,
  text TEXT NOT NULL,
  position INTEGER NOT NULL,
  note TEXT,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (source_id) REFERENCES sources(id) ON DELETE CASCADE
);

-- Sources table: 内容源
CREATE TABLE IF NOT EXISTS sources (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('article', 'video', 'pdf', 'rss', 'twitter', 'youtube')),
  title TEXT NOT NULL,
  url TEXT,
  content TEXT,
  metadata TEXT, -- JSON
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

-- Whiteboards table: 白板（Heptabase风格）
CREATE TABLE IF NOT EXISTS whiteboards (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  metadata TEXT, -- JSON (nodes and edges stored here for simplicity)
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

-- Whiteboard nodes
CREATE TABLE IF NOT EXISTS whiteboard_nodes (
  id TEXT PRIMARY KEY,
  whiteboard_id TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('block', 'page', 'custom')),
  block_id TEXT,
  page_id TEXT,
  x REAL NOT NULL,
  y REAL NOT NULL,
  width REAL NOT NULL DEFAULT 200,
  height REAL NOT NULL DEFAULT 100,
  content TEXT,
  metadata TEXT, -- JSON
  FOREIGN KEY (whiteboard_id) REFERENCES whiteboards(id) ON DELETE CASCADE,
  FOREIGN KEY (block_id) REFERENCES blocks(id) ON DELETE SET NULL,
  FOREIGN KEY (page_id) REFERENCES pages(id) ON DELETE SET NULL
);

-- Whiteboard edges
CREATE TABLE IF NOT EXISTS whiteboard_edges (
  id TEXT PRIMARY KEY,
  whiteboard_id TEXT NOT NULL,
  source_id TEXT NOT NULL,
  target_id TEXT NOT NULL,
  type TEXT,
  metadata TEXT, -- JSON
  FOREIGN KEY (whiteboard_id) REFERENCES whiteboards(id) ON DELETE CASCADE,
  FOREIGN KEY (source_id) REFERENCES whiteboard_nodes(id) ON DELETE CASCADE,
  FOREIGN KEY (target_id) REFERENCES whiteboard_nodes(id) ON DELETE CASCADE
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_blocks_page_id ON blocks(page_id);
CREATE INDEX IF NOT EXISTS idx_blocks_parent_id ON blocks(parent_id);
CREATE INDEX IF NOT EXISTS idx_blocks_order ON blocks(page_id, order_index);
CREATE INDEX IF NOT EXISTS idx_pages_slug ON pages(slug);
CREATE INDEX IF NOT EXISTS idx_links_source ON links(source_id, source_type);
CREATE INDEX IF NOT EXISTS idx_links_target ON links(target_id, target_type);
CREATE INDEX IF NOT EXISTS idx_highlights_source ON highlights(source_id);
CREATE INDEX IF NOT EXISTS idx_whiteboard_nodes_board ON whiteboard_nodes(whiteboard_id);
CREATE INDEX IF NOT EXISTS idx_whiteboard_edges_board ON whiteboard_edges(whiteboard_id);
`;
}
