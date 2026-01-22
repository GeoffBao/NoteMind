#!/bin/bash
# 使用 npm 安装所有依赖的脚本

echo "使用 npm 安装 NoteMind 依赖..."

# 安装根目录依赖
echo "安装根目录依赖..."
npm install

# 安装 shared 包
echo "安装 shared 包..."
cd packages/shared
npm install
cd ../..

# 安装 database 包
echo "安装 database 包..."
cd packages/database
npm install
cd ../..

# 安装 sync-server 包
echo "安装 sync-server 包..."
cd packages/sync-server
npm install
cd ../..

# 安装 web 包
echo "安装 web 包..."
cd packages/web
npm install
cd ../..

echo "安装完成！"
echo ""
echo "启动开发服务器："
echo "  cd packages/web && npm run dev"
