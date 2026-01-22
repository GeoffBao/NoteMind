/**
 * Supabase服务
 * 用于云端同步和备份
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';

export interface SupabaseConfig {
  url: string;
  anonKey: string;
  serviceKey?: string; // 仅服务端使用，权限更高
}

export class SupabaseService {
  private client: SupabaseClient;
  private serviceClient?: SupabaseClient;

  constructor(config: SupabaseConfig) {
    this.client = createClient(config.url, config.anonKey, {
      auth: {
        persistSession: false, // 服务端不需要持久化session
      },
    });

    if (config.serviceKey) {
      this.serviceClient = createClient(config.url, config.serviceKey, {
        auth: {
          persistSession: false,
        },
      });
    }
  }

  /**
   * 同步数据到云端（Upsert）
   */
  async sync<T extends { id: string }>(
    table: string,
    data: T | T[]
  ): Promise<void> {
    const items = Array.isArray(data) ? data : [data];
    
    const { error } = await this.client
      .from(table)
      .upsert(items, {
        onConflict: 'id',
        ignoreDuplicates: false,
      });

    if (error) {
      console.error(`Failed to sync ${table}:`, error);
      throw error;
    }
  }

  /**
   * 从云端获取数据
   */
  async fetch<T>(
    table: string,
    options?: {
      filter?: string;
      orderBy?: string;
      limit?: number;
      offset?: number;
    }
  ): Promise<T[]> {
    let query = this.client.from(table).select('*');

    if (options?.filter) {
      query = query.eq('id', options.filter); // 简化示例
    }

    if (options?.orderBy) {
      query = query.order(options.orderBy, { ascending: false });
    }

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    if (options?.offset) {
      query = query.range(options.offset, options.offset + (options.limit || 10) - 1);
    }

    const { data, error } = await query;

    if (error) {
      console.error(`Failed to fetch ${table}:`, error);
      throw error;
    }

    return (data || []) as T[];
  }

  /**
   * 订阅表变更（实时同步）
   */
  subscribe<T>(
    table: string,
    callback: (payload: {
      eventType: 'INSERT' | 'UPDATE' | 'DELETE';
      new: T | null;
      old: T | null;
    }) => void
  ) {
    const channel = this.client
      .channel(`${table}_changes`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table,
        },
        (payload) => {
          callback({
            eventType: payload.eventType as 'INSERT' | 'UPDATE' | 'DELETE',
            new: payload.new as T | null,
            old: payload.old as T | null,
          });
        }
      )
      .subscribe();

    return () => {
      this.client.removeChannel(channel);
    };
  }

  /**
   * 获取自指定时间以来的变更
   */
  async getChangesSince<T>(
    table: string,
    since: number
  ): Promise<T[]> {
    const { data, error } = await this.client
      .from(table)
      .select('*')
      .gte('updated_at', since)
      .order('updated_at', { ascending: true });

    if (error) {
      console.error(`Failed to get changes for ${table}:`, error);
      throw error;
    }

    return (data || []) as T[];
  }

  /**
   * 批量删除
   */
  async delete(table: string, ids: string[]): Promise<void> {
    const { error } = await this.client
      .from(table)
      .delete()
      .in('id', ids);

    if (error) {
      console.error(`Failed to delete from ${table}:`, error);
      throw error;
    }
  }
}
