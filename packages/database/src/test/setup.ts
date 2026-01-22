import { beforeAll, afterAll } from 'vitest';
import { unlinkSync, existsSync } from 'fs';
import { join } from 'path';

// 测试数据库路径
export const TEST_DB_PATH = join(__dirname, '../test.db');

// 每个测试套件前清理测试数据库
beforeAll(() => {
  if (existsSync(TEST_DB_PATH)) {
    unlinkSync(TEST_DB_PATH);
  }
});

// 每个测试套件后清理测试数据库
afterAll(() => {
  if (existsSync(TEST_DB_PATH)) {
    unlinkSync(TEST_DB_PATH);
  }
});
