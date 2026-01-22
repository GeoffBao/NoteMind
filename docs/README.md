# NoteMind 文档分类规则

## 📁 文档目录结构

```
docs/
├── README.md              # 本文档（文档索引和分类规则）
├── user/                  # 用户文档（面向最终用户）
│   ├── README.md          # 项目介绍和快速开始
│   ├── INSTALL.md         # 安装指南
│   └── QUICKSTART.md      # 快速开始指南
├── technical/             # 技术文档（面向开发者）
│   ├── BUILD_STATUS.md    # 构建状态
│   ├── TEST_QUICK_START.md # 测试快速开始
│   ├── TESTING.md         # 测试指南
│   └── MANUAL_TESTING.md  # 人工测试清单
├── design/                # 设计文档（UI/UX设计）
│   └── UI_UX_REVIEW.md    # UI/UX审查报告
├── security/              # 安全文档（安全相关）
│   ├── SECURITY_FIXES.md  # 安全修复清单
│   └── CODE_REVIEW.md     # 代码审查报告
└── product/               # 产品文档（产品需求）
    └── PRODUCT_REVIEW.md   # 产品需求审查
```

## 📋 分类规则

### 1. 用户文档 (`docs/user/`)
**用途**：面向最终用户的使用指南
**特点**：
- 非技术性语言
- 注重操作步骤
- 包含常见问题解答

**文件**：
- `README.md` - 项目介绍、功能概览
- `INSTALL.md` - 安装步骤、环境配置
- `QUICKSTART.md` - 快速开始、功能演示

### 2. 技术文档 (`docs/technical/`)
**用途**：面向开发者的技术文档
**特点**：
- 技术细节
- 开发流程
- 测试指南

**文件**：
- `BUILD_STATUS.md` - 构建状态、已知问题
- `TEST_QUICK_START.md` - 测试快速开始
- `TESTING.md` - 测试策略、工具配置
- `MANUAL_TESTING.md` - 人工测试清单

### 3. 设计文档 (`docs/design/`)
**用途**：UI/UX设计相关文档
**特点**：
- 设计规范
- UI审查
- 交互设计

**文件**：
- `UI_UX_REVIEW.md` - UI/UX审查报告、设计建议

**⚠️ 注意**：设计文档中的改进建议需要研发团队实现，详见下方"需要研发处理的文档"。

### 4. 安全文档 (`docs/security/`)
**用途**：安全相关文档
**特点**：
- 安全漏洞
- 修复方案
- 代码审查

**文件**：
- `SECURITY_FIXES.md` - 安全修复清单、优先级
- `CODE_REVIEW.md` - 代码审查报告、整改方案

**⚠️ 注意**：安全文档中的修复项需要研发团队处理，详见下方"需要研发处理的文档"。

### 5. 产品文档 (`docs/product/`)
**用途**：产品需求、功能规划
**特点**：
- 产品定位
- 功能分析
- 优先级建议

**文件**：
- `PRODUCT_REVIEW.md` - 产品需求审查、功能分析

**⚠️ 注意**：产品文档中的功能需求需要研发团队实现，详见下方"需要研发处理的文档"。

## 🚨 需要研发处理的文档

以下文档由设计经理或产品经理创建，**需要研发经理安排开发任务**：

### 1. 设计文档 - `docs/design/UI_UX_REVIEW.md`
**创建者**：设计经理
**需要处理的内容**：
- ✅ P0 优先级改进（本周）
  - 统一卡片设计
  - 品牌色系统
  - 导航栏分离
- ✅ P1 优先级优化（1个月）
  - 首页重新设计
  - 图标系统
  - 字体优化
- ✅ P2 优先级增强（2-3个月）
  - 暗色模式
  - 动画系统
  - 响应式优化

**建议**：研发经理根据优先级安排开发任务，与设计经理确认设计细节。

### 2. 产品文档 - `docs/product/PRODUCT_REVIEW.md`
**创建者**：产品经理
**需要处理的内容**：
- ✅ Phase 1 核心闭环（2-3个月）
  - 数据库集成到前端
  - 编辑器基础功能完善
  - 双向链接完整实现
  - Logseq查询功能
  - 快速捕获流程
  - AI自动分类
- ✅ Phase 2 功能增强（3-4个月）
  - Heptabase白板
  - Readwise高亮提取
  - YouMind创作助手
  - 工作台统一入口
  - AI深度集成
  - 知识图谱交互优化

**建议**：研发经理根据产品优先级制定开发计划，与产品经理确认需求细节。

### 3. 安全文档 - `docs/security/SECURITY_FIXES.md` 和 `docs/security/CODE_REVIEW.md`
**创建者**：安全审查/代码审查
**需要处理的内容**：
- ✅ P0 紧急修复（本周）
  - XSS漏洞修复
  - API密钥安全
  - WebSocket认证
- ✅ P1 高优先级（本月）
  - SQL注入防护
  - 输入验证
  - WebSocket消息限制
  - 操作验证加强

**建议**：研发经理优先处理P0安全问题，安排安全修复任务。

## 📝 文档命名规范

1. **使用大写字母**：所有文档使用大写字母命名（如 `README.md`、`INSTALL.md`）
2. **使用下划线分隔**：多词文件名使用下划线（如 `TEST_QUICK_START.md`）
3. **描述性命名**：文件名应清晰描述文档内容

## 🔄 文档更新流程

1. **创建文档**：根据内容类型放入对应目录
2. **更新索引**：在本文档中更新文件列表
3. **标记状态**：如果文档需要其他团队处理，在"需要研发处理的文档"中标记
4. **定期审查**：每月审查文档结构，确保分类正确

## 📌 快速查找

- **想了解项目**：查看 `docs/user/README.md`
- **想安装项目**：查看 `docs/user/INSTALL.md`
- **想开始开发**：查看 `docs/user/QUICKSTART.md`
- **想运行测试**：查看 `docs/technical/TEST_QUICK_START.md`
- **想了解设计**：查看 `docs/design/UI_UX_REVIEW.md`
- **想了解安全**：查看 `docs/security/CODE_REVIEW.md`
- **想了解产品**：查看 `docs/product/PRODUCT_REVIEW.md`
