#!/bin/bash
# 为 npm 设置项目的脚本
# 将 workspace:* 依赖替换为 file: 协议

set -e

echo "设置 npm 兼容环境..."

# 首先修复 shared 包的 package.json（移除 workspace:*）
echo "1. 修复 shared 包配置..."
cd packages/shared
if command -v node &> /dev/null; then
  node -e "
    const fs = require('fs');
    const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    // 移除 workspace: 依赖
    Object.keys(pkg.dependencies || {}).forEach(key => {
      if (pkg.dependencies[key] === 'workspace:*') {
        delete pkg.dependencies[key];
      }
    });
    Object.keys(pkg.devDependencies || {}).forEach(key => {
      if (pkg.devDependencies[key] === 'workspace:*') {
        delete pkg.devDependencies[key];
      }
    });
    fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
  "
fi
npm install
cd ../..

# 构建 shared 包（如果需要）
echo "2. 构建 shared 包..."
cd packages/shared
npm run build 2>/dev/null || echo "  (跳过构建，使用源码)"
cd ../..

# 修改 web 包的 package.json，将 workspace:* 改为 file:../shared
echo "3. 更新 web 包依赖..."
cd packages/web
# 使用 sed 或 node 脚本来替换
if command -v node &> /dev/null; then
  node -e "
    const fs = require('fs');
    const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    if (pkg.dependencies['@notemind/shared'] === 'workspace:*') {
      pkg.dependencies['@notemind/shared'] = 'file:../shared';
    }
    fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
  "
fi
npm install
cd ../..

# 修改 database 包的 package.json
echo "4. 更新 database 包依赖..."
cd packages/database
if command -v node &> /dev/null; then
  node -e "
    const fs = require('fs');
    const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    if (pkg.dependencies['@notemind/shared'] === 'workspace:*') {
      pkg.dependencies['@notemind/shared'] = 'file:../shared';
    }
    fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
  "
fi
npm install
cd ../..

# 安装 sync-server
echo "5. 安装 sync-server 包..."
cd packages/sync-server
npm install
cd ../..

echo ""
echo "✅ 安装完成！"
echo ""
echo "启动开发服务器："
echo "  cd packages/web && npm run dev"
