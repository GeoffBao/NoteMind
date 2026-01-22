#!/usr/bin/env node
/**
 * 修复 better-sqlite3 的 binding.gyp 以支持 C++20
 * 解决 Node.js 24+ 的编译问题
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 查找 better-sqlite3 的 binding.gyp
const findBetterSqlite3 = (dir) => {
  const nodeModules = path.join(dir, 'node_modules');
  if (!fs.existsSync(nodeModules)) return null;
  
  // 检查 pnpm 的 .pnpm 结构
  const pnpmPath = path.join(nodeModules, '.pnpm');
  if (fs.existsSync(pnpmPath)) {
    const entries = fs.readdirSync(pnpmPath);
    for (const entry of entries) {
      if (entry.startsWith('better-sqlite3@')) {
        const bindingPath = path.join(pnpmPath, entry, 'node_modules', 'better-sqlite3', 'binding.gyp');
        if (fs.existsSync(bindingPath)) {
          return bindingPath;
        }
      }
    }
  }
  
  // 检查普通 node_modules
  const normalPath = path.join(nodeModules, 'better-sqlite3', 'binding.gyp');
  if (fs.existsSync(normalPath)) {
    return normalPath;
  }
  
  return null;
};

const projectRoot = path.resolve(__dirname, '../../..');
const bindingPath = findBetterSqlite3(projectRoot);

if (!bindingPath) {
  console.log('better-sqlite3 not found, skipping fix');
  process.exit(0);
}

console.log(`Fixing binding.gyp at: ${bindingPath}`);

let content = fs.readFileSync(bindingPath, 'utf8');

// 替换 C++17 为 C++20
content = content.replace(/'cflags_cc':\s*\['-std=c\+\+17'\]/g, "'cflags_cc': ['-std=c++20']");
content = content.replace(/'OTHER_CPLUSPLUSFLAGS':\s*\['-std=c\+\+17'/g, "'OTHER_CPLUSPLUSFLAGS': ['-std=c++20'");
content = content.replace(/\/std:c\+\+17/g, '/std:c++20');

fs.writeFileSync(bindingPath, content, 'utf8');
console.log('✓ Fixed binding.gyp to use C++20');
