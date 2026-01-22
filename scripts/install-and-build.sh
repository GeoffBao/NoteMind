#!/bin/bash
# 完整的安装和构建脚本

set -e

echo "🚀 NoteMind 安装和构建脚本"
echo "================================"

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未找到 Node.js，请先安装 Node.js >= 18.0.0"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ 错误: Node.js 版本需要 >= 18.0.0，当前版本: $(node -v)"
    exit 1
fi

echo "✅ Node.js 版本: $(node -v)"

# 尝试使用 pnpm
if command -v pnpm &> /dev/null; then
    echo ""
    echo "📦 使用 pnpm 安装依赖..."
    pnpm install
    echo ""
    echo "🔨 构建项目..."
    pnpm build || echo "⚠️  构建失败，但继续..."
    echo ""
    echo "✅ 安装完成！"
    echo ""
    echo "启动开发服务器:"
    echo "  pnpm dev"
    exit 0
fi

# 如果没有 pnpm，使用 npm
echo ""
echo "⚠️  未找到 pnpm，使用 npm 安装（需要分别安装各包）"
echo ""

# 创建临时目录来避免 workspace 问题
TEMP_DIR=$(mktemp -d)
echo "📁 使用临时目录: $TEMP_DIR"

# 安装 shared 包
echo ""
echo "1️⃣  安装 shared 包..."
cd packages/shared
# 临时移除父级 package.json 的影响
cp package.json "$TEMP_DIR/shared-package.json"
npm install --prefix . 2>&1 | grep -v "workspace:" || npm install
cd ../..

# 安装 web 包
echo ""
echo "2️⃣  安装 web 包..."
cd packages/web
npm install --prefix . 2>&1 | grep -v "workspace:" || npm install
cd ../..

# 安装 database 包
echo ""
echo "3️⃣  安装 database 包..."
cd packages/database
npm install --prefix . 2>&1 | grep -v "workspace:" || npm install
cd ../..

# 安装 sync-server 包
echo ""
echo "4️⃣  安装 sync-server 包..."
cd packages/sync-server
npm install --prefix . 2>&1 | grep -v "workspace:" || npm install
cd ../..

echo ""
echo "✅ 所有依赖安装完成！"
echo ""
echo "启动开发服务器:"
echo "  cd packages/web && npm run dev"
