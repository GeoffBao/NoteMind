/**
 * 同步管理器
 * 协调本地SQLite和云端Supabase的同步
 */

import { NoteMindDatabase } from '@notemind/database';
import { SupabaseService } from './supabase';
import { Block, Page, Link, Highlight, Source } from '@notemind/shared';

export interface SyncStatus {
  lastSyncTime: number;
  isSyncing: boolean;
  pendingOperations: number;
  error?: string;
}

export class SyncManager {
  private localDb: NoteMindDatabase;
  private supabase?: SupabaseService;
  private syncStatus: SyncStatus = {
    lastSyncTime: 0,
    isSyncing: false,
    pendingOperations: 0,
  };

  constructor(localDb: NoteMindDatabase, supabase?: SupabaseService) {
    this.localDb = localDb;
    this.supabase = supabase;
  }

  /**
   * 初始化同步
   */
  async initialize(): Promise<void> {
    if (!this.supabase) {
      console.log('Supabase not configured, using local-only mode');
      return;
    }

    // 订阅实时变更
    this.setupRealtimeSubscriptions();

    // 执行初始同步
    await this.syncAll();
  }

  /**
   * 设置实时订阅
   */
  private setupRealtimeSubscriptions(): void {
    if (!this.supabase) return;

    // 订阅blocks变更
    this.supabase.subscribe<Block>('blocks', (payload) => {
      this.handleRemoteChange('blocks', payload);
    });

    // 订阅pages变更
    this.supabase.subscribe<Page>('pages', (payload) => {
      this.handleRemoteChange('pages', payload);
    });

    // 订阅highlights变更
    this.supabase.subscribe<Highlight>('highlights', (payload) => {
      this.handleRemoteChange('highlights', payload);
    });
  }

  /**
   * 处理远程变更
   */
  private async handleRemoteChange(
    table: string,
    payload: {
      eventType: 'INSERT' | 'UPDATE' | 'DELETE';
      new: any | null;
      old: any | null;
    }
  ): Promise<void> {
    try {
      switch (payload.eventType) {
        case 'INSERT':
        case 'UPDATE':
          if (payload.new) {
            await this.applyRemoteOperation(table, payload.new);
          }
          break;
        case 'DELETE':
          if (payload.old) {
            await this.deleteLocal(table, payload.old.id);
          }
          break;
      }
    } catch (error) {
      console.error(`Failed to handle remote change for ${table}:`, error);
    }
  }

  /**
   * 应用远程操作到本地（CRDT合并）
   */
  private async applyRemoteOperation(table: string, data: any): Promise<void> {
    // TODO: 实现CRDT合并逻辑；NoteMindDatabase 暂无通用 getById/update，先 no-op
    void table;
    void data;
  }

  /**
   * 删除本地数据
   */
  private async deleteLocal(table: string, id: string): Promise<void> {
    void table;
    void id;
    // TODO: NoteMindDatabase 暂无通用 delete，先 no-op
  }

  /**
   * 同步所有数据
   */
  async syncAll(): Promise<void> {
    if (!this.supabase) return;

    this.syncStatus.isSyncing = true;
    this.syncStatus.error = undefined;

    try {
      // 1. 推送本地变更到云端
      await this.pushLocalChanges();

      // 2. 拉取云端变更到本地
      await this.pullRemoteChanges();

      this.syncStatus.lastSyncTime = Date.now();
    } catch (error) {
      this.syncStatus.error = error instanceof Error ? error.message : 'Unknown error';
      console.error('Sync failed:', error);
    } finally {
      this.syncStatus.isSyncing = false;
    }
  }

  /**
   * 推送本地变更到云端
   */
  private async pushLocalChanges(): Promise<void> {
    if (!this.supabase) return;

    // TODO: 从本地数据库获取待同步的操作；NoteMindDatabase 暂无通用 getAll，先跳过推送
    const tables = ['blocks', 'pages', 'highlights', 'sources', 'links'];
    for (const table of tables) {
      try {
        const db = this.localDb as unknown as { getAll?: (t: string) => Promise<unknown[]> };
        const localData = db.getAll ? await db.getAll(table) : [];
        if (Array.isArray(localData) && localData.length > 0) {
          await this.supabase.sync(table, localData as { id: string }[]);
        }
      } catch (error) {
        console.error(`Failed to push ${table}:`, error);
      }
    }
  }

  /**
   * 拉取云端变更到本地
   */
  private async pullRemoteChanges(): Promise<void> {
    if (!this.supabase) return;

    const tables = ['blocks', 'pages', 'highlights', 'sources', 'links'];
    
    for (const table of tables) {
      try {
        const remoteData = await this.supabase.getChangesSince(
          table,
          this.syncStatus.lastSyncTime
        );

        for (const item of remoteData) {
          await this.applyRemoteOperation(table, item);
        }
      } catch (error) {
        console.error(`Failed to pull ${table}:`, error);
      }
    }
  }

  /**
   * 获取同步状态
   */
  getStatus(): SyncStatus {
    return { ...this.syncStatus };
  }

  /**
   * 手动触发同步
   */
  async manualSync(): Promise<void> {
    await this.syncAll();
  }
}
