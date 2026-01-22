/**
 * 统一数据模型类型定义
 */

export interface Block {
  id: string;
  content: string;
  type: BlockType;
  parentId: string | null;
  pageId: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
  metadata?: Record<string, unknown>;
}

export type BlockType =
  | 'paragraph'
  | 'heading'
  | 'list'
  | 'code'
  | 'quote'
  | 'callout'
  | 'image'
  | 'link'
  | 'embed';

export interface Page {
  id: string;
  title: string;
  slug: string;
  journalDate?: string; // YYYY-MM-DD (for Daily/Weekly Journals)
  journalType?: 'daily' | 'weekly' | 'project' | 'custom'; // Journal类型
  createdAt: Date;
  updatedAt: Date;
  metadata?: Record<string, unknown>;
}

// Journal扩展接口
export interface Journal extends Page {
  journalDate: string; // Required for Journals
  journalType: 'daily' | 'weekly' | 'project' | 'custom';
  linkedSourceIds?: string[]; // 关联的Sources
  linkedHighlightIds?: string[]; // 关联的Highlights
}

export interface Tag {
  id: string;
  name: string;
  color?: string;
  parentId?: string;
  createdAt: Date;
}

export interface Link {
  id: string;
  sourceId: string; // Block or Page ID
  targetId: string; // Block or Page ID
  sourceType: 'block' | 'page';
  targetType: 'block' | 'page';
  createdAt: Date;
}

export interface Highlight {
  id: string;
  sourceId: string;
  text: string;
  position: number;
  note?: string;
  createdAt: Date;
}

export interface Source {
  id: string;
  type: 'article' | 'video' | 'pdf' | 'rss' | 'twitter' | 'youtube' | 'podcast' | 'book' | 'highlight' | 'journal';
  title: string;
  url?: string;
  content?: string;
  thumbnailUrl?: string; // 缩略图URL
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

export interface Whiteboard {
  id: string;
  name: string;
  nodes: WhiteboardNode[];
  edges: WhiteboardEdge[];
  createdAt: Date;
  updatedAt: Date;
}

export interface WhiteboardNode {
  id: string;
  type: 'block' | 'page' | 'custom';
  blockId?: string;
  pageId?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  content?: string;
}

export interface WhiteboardEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
}

export interface GraphNode {
  id: string;
  label: string;
  type: 'page' | 'block' | 'tag' | 'journal' | 'note' | 'source' | 'creation';
  group?: number;
}

export interface GraphEdge {
  source: string;
  target: string;
  value?: number;
}

// ============================================
// SN(A)CK 系统类型定义
// ============================================

// Board = Area（知识领域）
export interface Board {
  id: string;
  title: string;
  description?: string;
  icon?: string; // 图标名称或emoji
  iconColor?: string; // 图标颜色（如'text-orange-500'）
  status: 'active' | 'archived';
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

// Note类型（SN(A)CK系统）
export type NoteType = 'fleeting' | 'atomic' | 'synthesis';

export interface Note {
  id: string;
  type: NoteType;
  title?: string;
  content: string;
  thumbnailUrl?: string; // 缩略图URL（用于预览）
  excerpt?: string; // 摘要/预览文本
  boardId?: string; // 所属Board/Area
  sourceId?: string; // 来源Source（如果有）
  linkedNoteIds?: string[]; // 关联的笔记ID（用于synthesis）
  tags?: string[]; // 标签
  metadata?: Record<string, unknown>; // atomicLevel等
  createdAt: Date;
  updatedAt: Date;
}

// Knowledge类型（SN(A)CK系统）
export type KnowledgeType = 'area' | 'topic' | 'concept' | 'framework' | 'mental-model';

export interface Knowledge {
  id: string;
  type: KnowledgeType;
  title: string;
  description?: string;
  thumbnailUrl?: string; // 缩略图URL（概念图、思维导图）
  boardId?: string; // 所属Board（Area）
  parentId?: string; // 父级Knowledge（如Topic属于Area）
  relatedNoteIds?: string[]; // 关联的Notes
  relatedSourceIds?: string[]; // 关联的Sources
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

// Creation类型（SN(A)CK系统）
export type CreationType = 'article' | 'video' | 'presentation' | 'book';

export interface CreationOutline {
  mainIdeas: string[];
  supportingDetails: Array<{
    idea: string;
    notes: string[]; // 引用的Note IDs
    sources: string[]; // 引用的Source IDs
  }>;
}

export interface Creation {
  id: string;
  title: string;
  type: CreationType;
  outline: CreationOutline;
  boardId?: string; // 所属Board/Area
  status: 'draft' | 'in-progress' | 'completed';
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

// Material类型（统一展示Sources、Notes、Concepts）
export type MaterialType = 'source' | 'note' | 'knowledge' | 'creation';

export interface Material {
  id: string;
  type: MaterialType;
  title: string;
  thumbnailUrl?: string;
  excerpt?: string;
  sourceType?: Source['type'];
  noteType?: NoteType;
  knowledgeType?: KnowledgeType;
  creationType?: CreationType;
  boardId: string; // 所属Board
  createdAt: Date;
  updatedAt: Date;
  metadata?: Record<string, unknown>;
}

// AI Chat记录
export interface AIChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface AIChatRecord {
  id: string;
  boardId: string;
  title?: string; // 对话标题（自动生成或用户输入）
  messages: AIChatMessage[];
  model?: string; // 'gpt-4', 'claude', etc.
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}
