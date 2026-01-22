#!/bin/bash
# 测试脚本

set -e

echo "🧪 NoteMind 测试脚本"
echo "===================="

# 检查 web 包是否已安装
if [ ! -d "packages/web/node_modules" ]; then
    echo "❌ web 包未安装，请先运行安装脚本"
    exit 1
fi

echo ""
echo "1️⃣  类型检查..."
cd packages/web
npm run type-check
cd ../..

echo ""
echo "2️⃣  构建项目..."
cd packages/web
npm run build
cd ../..

echo ""
echo "✅ 测试完成！"
echo ""
echo "启动开发服务器:"
echo "  cd packages/web && npm run dev"
