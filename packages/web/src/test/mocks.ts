/**
 * 测试 Mock 工具
 * 用于统一管理测试中的 mock 对象
 */

import { vi } from 'vitest';

// Mock WebSocket
export const mockWebSocket = () => {
  const mockWs = {
    send: vi.fn(),
    close: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    readyState: WebSocket.OPEN,
  };

  global.WebSocket = vi.fn(() => mockWs as any) as any;

  return mockWs;
};

// Mock localStorage
export const mockLocalStorage = () => {
  const store: Record<string, string> = {};

  return {
    getItem: vi.fn((key: string) => store[key] || null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value.toString();
    }),
    removeItem: vi.fn((key: string) => {
      delete store[key];
    }),
    clear: vi.fn(() => {
      Object.keys(store).forEach((key) => delete store[key]);
    }),
    get length() {
      return Object.keys(store).length;
    },
    key: vi.fn((index: number) => {
      const keys = Object.keys(store);
      return keys[index] || null;
    }),
  };
};

// Mock AI 服务
export const mockAIService = () => {
  return {
    chatWithAI: vi.fn().mockResolvedValue({
      response: '这是 AI 的测试响应',
      tokens: { input: 10, output: 20 },
    }),
    summarizeContent: vi.fn().mockResolvedValue({
      summary: '这是内容摘要',
      tokens: { input: 100, output: 50 },
    }),
    generateTags: vi.fn().mockResolvedValue({
      tags: ['标签1', '标签2'],
      tokens: { input: 50, output: 10 },
    }),
  };
};

// Mock 数据库
export const mockDatabase = () => {
  return {
    createBlock: vi.fn(),
    getBlock: vi.fn(),
    updateBlock: vi.fn(),
    deleteBlock: vi.fn(),
    getBlocksByPage: vi.fn().mockResolvedValue([]),
    createPage: vi.fn(),
    getPage: vi.fn(),
    getAllPages: vi.fn().mockResolvedValue([]),
  };
};

// Mock React Query
export const createMockQueryClient = () => {
  const { QueryClient } = require('@tanstack/react-query');
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        cacheTime: 0,
      },
      mutations: {
        retry: false,
      },
    },
  });
};
