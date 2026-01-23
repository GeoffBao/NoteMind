/**
 * API客户端服务
 * 统一管理所有后端API调用
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  pagination?: {
    total: number;
    limit: number;
    offset: number;
  };
}

async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    console.log('[API] Request:', url, options?.method || 'GET');
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[API] HTTP error:', response.status, errorText);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('[API] Response:', endpoint, data.success ? 'success' : 'error');
    return data;
  } catch (error) {
    console.error('[API] Request failed:', endpoint, error);
    
    // 如果是网络错误，提供更明确的错误信息
    if (error instanceof TypeError && error.message.includes('fetch')) {
      // 检查是否是连接被拒绝（后端未运行）
      const isConnectionRefused = error.message.includes('Failed to fetch') || 
                                   error.message.includes('NetworkError') ||
                                   error.message.includes('Network request failed');
      
      return {
        success: false,
        error: isConnectionRefused 
          ? `无法连接到后端服务器 (${API_BASE_URL})。请确保后端服务器正在运行。`
          : 'Failed to fetch',
      };
    }
    
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

// Library API
export const libraryApi = {
  getContent: (params?: { status?: string; limit?: number; offset?: number }) => {
    const query = new URLSearchParams();
    if (params?.status) query.append('status', params.status);
    if (params?.limit) query.append('limit', String(params.limit));
    if (params?.offset) query.append('offset', String(params.offset));
    return request(`/api/library/content?${query.toString()}`);
  },

  getRssFeeds: () => request('/api/library/rss-feeds'),

  addRssFeed: (data: { name: string; url: string; iconColor?: string }) =>
    request('/api/library/rss-feeds', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  addContent: (data: { url: string; title?: string; excerpt?: string; imageUrl?: string; sourceType?: string }) =>
    request('/api/library/content', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateContentStatus: (id: string, status: 'inbox' | 'later' | 'archive') =>
    request(`/api/library/content/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),
};

// Reader API
export const readerApi = {
  getArticle: (id: string) => request(`/api/reader/article/${id}`),

  getSummary: (id: string) => request(`/api/reader/article/${id}/summary`),

  createHighlight: (articleId: string, data: { text: string; position: number; note?: string }) =>
    request(`/api/reader/article/${articleId}/highlight`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  exportToJournal: (articleId: string, data?: { pageId?: string; includeHighlights?: boolean; includeSummary?: boolean }) =>
    request(`/api/reader/article/${articleId}/export`, {
      method: 'POST',
      body: JSON.stringify(data || {}),
    }),
};

// Daily Review API
export const dailyReviewApi = {
  getToday: () => request('/api/daily-review/today'),

  getStats: () => request('/api/daily-review/stats'),

  performAction: (reviewId: string, action: 'discard' | 'add_to_journal' | 'keep_in_rotation', options?: { journalId?: string; journalDate?: string }) =>
    request(`/api/daily-review/${reviewId}/action`, {
      method: 'POST',
      body: JSON.stringify({ action, ...options }),
    }),
};

// Whiteboard API (Heptabase-style: cards = sources + notes + creations, journals as sources)
export interface WhiteboardCard {
  id: string;
  type: 'source' | 'note' | 'creation';
  subType?: string;
  title: string;
  excerpt?: string;
  thumbnailUrl?: string;
  payload?: Record<string, unknown>;
  createdAt: number;
  updatedAt: number;
}

export const whiteboardApi = {
  getCards: (params?: { limit?: number }) => {
    const q = new URLSearchParams();
    if (params?.limit) q.set('limit', String(params.limit));
    return request<WhiteboardCard[]>(`/api/whiteboard/cards?${q.toString()}`);
  },
};

// Journals API
export const journalsApi = {
  getList: (params?: { journalType?: string; startDate?: string; endDate?: string; limit?: number; offset?: number }) => {
    const query = new URLSearchParams();
    if (params?.journalType) query.append('journalType', params.journalType);
    if (params?.startDate) query.append('startDate', params.startDate);
    if (params?.endDate) query.append('endDate', params.endDate);
    if (params?.limit) query.append('limit', String(params.limit));
    if (params?.offset) query.append('offset', String(params.offset));
    return request(`/api/journals?${query.toString()}`);
  },
  getDaily: (date: string) => request(`/api/journals/daily/${date}`),
  getTimeline: (params?: { startDate?: string; endDate?: string; limit?: number }) => {
    const q = new URLSearchParams();
    if (params?.startDate) q.set('startDate', params.startDate);
    if (params?.endDate) q.set('endDate', params.endDate);
    if (params?.limit) q.set('limit', String(params.limit));
    return request<{ date: string; journal: any }[]>(`/api/journals/timeline?${q.toString()}`);
  },
  getById: (id: string) => request(`/api/journals/${id}`),
  create: (data: { title: string; slug?: string; journalDate: string; journalType: 'daily' | 'weekly' | 'project' | 'custom'; metadata?: any }) =>
    request('/api/journals', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: Partial<{ title: string; slug: string; journalDate: string; journalType: string; metadata: any }>) =>
    request(`/api/journals/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => request(`/api/journals/${id}`, { method: 'DELETE' }),
  linkSource: (id: string, sourceId: string) => request(`/api/journals/${id}/sources`, { method: 'POST', body: JSON.stringify({ sourceId }) }),
  linkHighlight: (id: string, highlightId: string) => request(`/api/journals/${id}/highlights`, { method: 'POST', body: JSON.stringify({ highlightId }) }),
  unlinkSource: (id: string, sourceId: string) => request(`/api/journals/${id}/sources/${sourceId}`, { method: 'DELETE' }),
  unlinkHighlight: (id: string, highlightId: string) => request(`/api/journals/${id}/highlights/${highlightId}`, { method: 'DELETE' }),
};

// Graph API (knowledge graph: nodes + edges, optional Journals/Notes)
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

// Tasks API (Craft-style)
export interface Task {
  id: string;
  title: string;
  dueDate: string | null;
  completed: boolean;
  metadata?: Record<string, unknown>;
  createdAt: number;
  updatedAt: number;
}

export const tasksApi = {
  getList: (params?: { filter?: 'inbox' | 'today' | 'upcoming' | 'all'; includeCompleted?: boolean; limit?: number; offset?: number }) => {
    const q = new URLSearchParams();
    if (params?.filter) q.set('filter', params.filter);
    if (params?.includeCompleted) q.set('includeCompleted', '1');
    if (params?.limit) q.set('limit', String(params.limit));
    if (params?.offset) q.set('offset', String(params.offset));
    return request<Task[]>(`/api/tasks?${q.toString()}`);
  },
  getById: (id: string) => request<Task>(`/api/tasks/${id}`),
  create: (data: { title: string; dueDate?: string | null; completed?: boolean }) =>
    request<Task>('/api/tasks', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: Partial<{ title: string; dueDate: string | null; completed: boolean }>) =>
    request<Task>(`/api/tasks/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => request(`/api/tasks/${id}`, { method: 'DELETE' }),
};

export const graphApi = {
  getGraph: (params?: { includeJournals?: boolean; includeNotes?: boolean }) => {
    const q = new URLSearchParams();
    if (params?.includeJournals) q.set('includeJournals', '1');
    if (params?.includeNotes) q.set('includeNotes', '1');
    return request<{ nodes: GraphNode[]; edges: GraphEdge[] }>(`/api/graph?${q.toString()}`);
  },
};
