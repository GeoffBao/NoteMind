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
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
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
