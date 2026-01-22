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
  createdAt: Date;
  updatedAt: Date;
  metadata?: Record<string, unknown>;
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
  type: 'article' | 'video' | 'pdf' | 'rss' | 'twitter' | 'youtube';
  title: string;
  url?: string;
  content?: string;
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
  type: 'page' | 'block' | 'tag';
  group?: number;
}

export interface GraphEdge {
  source: string;
  target: string;
  value?: number;
}
