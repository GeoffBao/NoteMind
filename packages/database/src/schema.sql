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

-- RSS Feeds table: RSS订阅源
CREATE TABLE IF NOT EXISTS rss_feeds (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  url TEXT NOT NULL UNIQUE,
  icon_color TEXT,
  metadata TEXT, -- JSON
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

-- Content Cards table: 内容卡片（Library视图）
CREATE TABLE IF NOT EXISTS content_cards (
  id TEXT PRIMARY KEY,
  source_id TEXT NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT,
  image_url TEXT,
  source_type TEXT NOT NULL, -- 'medium', 'substack', 'the_verge', etc.
  read_time INTEGER, -- minutes
  status TEXT NOT NULL DEFAULT 'inbox' CHECK (status IN ('inbox', 'later', 'archive')),
  metadata TEXT, -- JSON
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (source_id) REFERENCES sources(id) ON DELETE CASCADE
);

-- Daily Review table: 每日回顾（间隔重复）
CREATE TABLE IF NOT EXISTS daily_reviews (
  id TEXT PRIMARY KEY,
  highlight_id TEXT NOT NULL,
  review_date TEXT NOT NULL, -- YYYY-MM-DD
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'discarded', 'kept')),
  reviewed_at INTEGER,
  next_review_date TEXT, -- YYYY-MM-DD (spaced repetition)
  ease_factor REAL DEFAULT 2.5, -- SM-2 algorithm
  interval_days INTEGER DEFAULT 1,
  repetition_count INTEGER DEFAULT 0,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (highlight_id) REFERENCES highlights(id) ON DELETE CASCADE
);

-- User Stats table: 用户统计（Total Highlights, Current Streak等）
CREATE TABLE IF NOT EXISTS user_stats (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL DEFAULT 'default',
  total_highlights INTEGER DEFAULT 0,
  current_streak INTEGER DEFAULT 0,
  last_review_date TEXT, -- YYYY-MM-DD
  metadata TEXT, -- JSON
  updated_at INTEGER NOT NULL
);

-- AI Summaries table: AI生成的摘要
CREATE TABLE IF NOT EXISTS ai_summaries (
  id TEXT PRIMARY KEY,
  source_id TEXT NOT NULL,
  summary_text TEXT NOT NULL,
  model TEXT, -- 'gpt-4', 'claude', etc.
  created_at INTEGER NOT NULL,
  FOREIGN KEY (source_id) REFERENCES sources(id) ON DELETE CASCADE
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
CREATE INDEX IF NOT EXISTS idx_content_cards_status ON content_cards(status);
CREATE INDEX IF NOT EXISTS idx_content_cards_source ON content_cards(source_id);
CREATE INDEX IF NOT EXISTS idx_daily_reviews_date ON daily_reviews(review_date);
CREATE INDEX IF NOT EXISTS idx_daily_reviews_highlight ON daily_reviews(highlight_id);
CREATE INDEX IF NOT EXISTS idx_daily_reviews_status ON daily_reviews(status);
CREATE INDEX IF NOT EXISTS idx_ai_summaries_source ON ai_summaries(source_id);
