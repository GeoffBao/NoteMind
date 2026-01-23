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

-- Pages table: 页面（类似Logseq，支持Journal）
CREATE TABLE IF NOT EXISTS pages (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  journal_date TEXT, -- YYYY-MM-DD (for Daily/Weekly Journals)
  journal_type TEXT CHECK (journal_type IN ('daily', 'weekly', 'project', 'custom')), -- Journal类型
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

-- Sources table: 内容源（SN(A)CK系统）
CREATE TABLE IF NOT EXISTS sources (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('article', 'video', 'pdf', 'rss', 'twitter', 'youtube', 'podcast', 'book', 'highlight', 'journal')),
  title TEXT NOT NULL,
  url TEXT,
  content TEXT,
  thumbnail_url TEXT, -- 缩略图URL
  metadata TEXT, -- JSON (author, publishedAt, duration, coverImage, tags等)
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

-- ============================================
-- SN(A)CK 系统表
-- ============================================

-- Boards table: Board = Area（知识领域）
CREATE TABLE IF NOT EXISTS boards (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  icon TEXT, -- 图标名称或emoji
  icon_color TEXT, -- 图标颜色（如'text-orange-500'）
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'archived')),
  metadata TEXT, -- JSON
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

-- Notes table: 笔记（SN(A)CK系统）
CREATE TABLE IF NOT EXISTS notes (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('fleeting', 'atomic', 'synthesis')),
  title TEXT,
  content TEXT NOT NULL,
  thumbnail_url TEXT, -- 缩略图URL（用于预览）
  excerpt TEXT, -- 摘要/预览文本
  board_id TEXT, -- 所属Board/Area
  source_id TEXT, -- 来源Source（如果有）
  linked_note_ids TEXT, -- JSON数组：关联的笔记ID（用于synthesis）
  tags TEXT, -- JSON数组：标签
  metadata TEXT, -- JSON (atomicLevel等)
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (board_id) REFERENCES boards(id) ON DELETE SET NULL,
  FOREIGN KEY (source_id) REFERENCES sources(id) ON DELETE SET NULL
);

-- Knowledge table: 知识（SN(A)CK系统）
CREATE TABLE IF NOT EXISTS knowledge (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('area', 'topic', 'concept', 'framework', 'mental-model')),
  title TEXT NOT NULL,
  description TEXT,
  thumbnail_url TEXT, -- 缩略图URL（概念图、思维导图）
  board_id TEXT, -- 所属Board（Area）
  parent_id TEXT, -- 父级Knowledge（如Topic属于Area）
  related_note_ids TEXT, -- JSON数组：关联的Notes
  related_source_ids TEXT, -- JSON数组：关联的Sources
  metadata TEXT, -- JSON
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (board_id) REFERENCES boards(id) ON DELETE SET NULL,
  FOREIGN KEY (parent_id) REFERENCES knowledge(id) ON DELETE SET NULL
);

-- Creations table: 创作（SN(A)CK系统）
CREATE TABLE IF NOT EXISTS creations (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('article', 'video', 'presentation', 'book')),
  outline TEXT NOT NULL, -- JSON: {mainIdeas: [], supportingDetails: []}
  board_id TEXT, -- 所属Board/Area
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'in-progress', 'completed')),
  metadata TEXT, -- JSON
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (board_id) REFERENCES boards(id) ON DELETE SET NULL
);

-- Board-Material relationships: Board与Materials的关联
CREATE TABLE IF NOT EXISTS board_materials (
  board_id TEXT NOT NULL,
  material_id TEXT NOT NULL,
  material_type TEXT NOT NULL CHECK (material_type IN ('source', 'note', 'knowledge', 'creation')),
  order_index INTEGER DEFAULT 0, -- 排序
  created_at INTEGER NOT NULL,
  PRIMARY KEY (board_id, material_id, material_type),
  FOREIGN KEY (board_id) REFERENCES boards(id) ON DELETE CASCADE
);

-- AI Chat records: AI对话记录（Board相关）
CREATE TABLE IF NOT EXISTS ai_chat_records (
  id TEXT PRIMARY KEY,
  board_id TEXT NOT NULL,
  title TEXT, -- 对话标题（自动生成或用户输入）
  messages TEXT NOT NULL, -- JSON数组：对话消息
  model TEXT, -- 'gpt-4', 'claude', etc.
  metadata TEXT, -- JSON
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (board_id) REFERENCES boards(id) ON DELETE CASCADE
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

-- SN(A)CK系统索引
CREATE INDEX IF NOT EXISTS idx_boards_status ON boards(status);
CREATE INDEX IF NOT EXISTS idx_notes_board_id ON notes(board_id);
CREATE INDEX IF NOT EXISTS idx_notes_type ON notes(type);
CREATE INDEX IF NOT EXISTS idx_notes_source_id ON notes(source_id);
CREATE INDEX IF NOT EXISTS idx_knowledge_board_id ON knowledge(board_id);
CREATE INDEX IF NOT EXISTS idx_knowledge_type ON knowledge(type);
CREATE INDEX IF NOT EXISTS idx_knowledge_parent_id ON knowledge(parent_id);
CREATE INDEX IF NOT EXISTS idx_creations_board_id ON creations(board_id);
CREATE INDEX IF NOT EXISTS idx_creations_status ON creations(status);
CREATE INDEX IF NOT EXISTS idx_board_materials_board ON board_materials(board_id);
CREATE INDEX IF NOT EXISTS idx_board_materials_type ON board_materials(material_type);
CREATE INDEX IF NOT EXISTS idx_ai_chat_records_board ON ai_chat_records(board_id);

-- ============================================
-- Journals 系统表
-- ============================================

-- Journal-Source关联表：Journal关联的内容源
CREATE TABLE IF NOT EXISTS journal_sources (
  journal_id TEXT NOT NULL,
  source_id TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (journal_id, source_id),
  FOREIGN KEY (journal_id) REFERENCES pages(id) ON DELETE CASCADE,
  FOREIGN KEY (source_id) REFERENCES sources(id) ON DELETE CASCADE
);

-- Journal-Highlight关联表：Journal关联的高亮
CREATE TABLE IF NOT EXISTS journal_highlights (
  journal_id TEXT NOT NULL,
  highlight_id TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (journal_id, highlight_id),
  FOREIGN KEY (journal_id) REFERENCES pages(id) ON DELETE CASCADE,
  FOREIGN KEY (highlight_id) REFERENCES highlights(id) ON DELETE CASCADE
);

-- Journals系统索引
CREATE INDEX IF NOT EXISTS idx_journal_sources_journal ON journal_sources(journal_id);
CREATE INDEX IF NOT EXISTS idx_journal_sources_source ON journal_sources(source_id);
CREATE INDEX IF NOT EXISTS idx_journal_highlights_journal ON journal_highlights(journal_id);
CREATE INDEX IF NOT EXISTS idx_journal_highlights_highlight ON journal_highlights(highlight_id);
CREATE INDEX IF NOT EXISTS idx_pages_journal_date ON pages(journal_date);
CREATE INDEX IF NOT EXISTS idx_pages_journal_type ON pages(journal_type);

-- Tasks table (Craft-style)
CREATE TABLE IF NOT EXISTS tasks (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  due_date TEXT,
  completed INTEGER NOT NULL DEFAULT 0,
  metadata TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_tasks_due_date ON tasks(due_date);
CREATE INDEX IF NOT EXISTS idx_tasks_completed ON tasks(completed);
`;
}
