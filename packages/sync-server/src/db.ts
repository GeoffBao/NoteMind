/**
 * 数据库实例管理
 * 单例模式，确保整个应用使用同一个数据库连接
 */

import { NoteMindDatabase } from '@notemind/database';
import { join } from 'path';
import { homedir } from 'os';
import { existsSync, mkdirSync } from 'fs';

let dbInstance: NoteMindDatabase | null = null;

export function getDatabase(): NoteMindDatabase {
  if (!dbInstance) {
    // 使用用户目录下的数据库文件
    const dbPath = process.env.DATABASE_PATH || join(homedir(), '.notemind', 'notemind.db');
    
    // 确保目录存在
    try {
      const dbDir = join(dbPath, '..');
      if (!existsSync(dbDir)) {
        mkdirSync(dbDir, { recursive: true });
      }
    } catch (error) {
      console.warn('Failed to create database directory, using in-memory database:', error);
    }

    dbInstance = new NoteMindDatabase(dbPath);
    console.log(`Database initialized at: ${dbPath}`);
  }
  return dbInstance;
}

export function closeDatabase(): void {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}
