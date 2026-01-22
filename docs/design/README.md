# NoteMind 设计文档

> **最后更新**: 2024-01-22

本文档目录包含NoteMind的所有设计文档，包括设计系统、页面设计、风格指南等。

---

## 📚 文档结构

### 核心文档

1. **[DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)** ⭐
   - 设计系统核心文档
   - 品牌视觉语言（配色、字体、圆角）
   - 组件系统（FeatureCard、Badge、EmptyState等）
   - 布局系统
   - 交互规范
   - 实施状态

2. **[PAGES_DESIGN.md](./PAGES_DESIGN.md)** ⭐
   - 所有页面的详细设计规范
   - 包括：Home、Board、Journals、Notes、Library、Daily Review、Graph、AI
   - 每个页面的布局结构、设计要点、实现状态

3. **[STYLE_GUIDES.md](./STYLE_GUIDES.md)** ⭐
   - 整合的风格指南
   - Logseq风格指南
   - Mobile Reader风格指南
   - YouMind风格指南
   - 风格应用场景

4. **[CHANGELOG.md](./CHANGELOG.md)**
   - UI/UX改进历史
   - 设计变更记录

### 参考文档（已整合，保留作为历史参考）

以下文档已整合到上述核心文档中，保留作为历史参考：

- `HOME_REDESIGN.md` → 已整合到 `PAGES_DESIGN.md`
- `BOARD_PAGE_DESIGN.md` → 已整合到 `PAGES_DESIGN.md`
- `LOGSEQ_REDESIGN.md` → 已整合到 `STYLE_GUIDES.md` 和 `PAGES_DESIGN.md`
- `LOGSEQ_STYLE_GUIDE.md` → 已整合到 `STYLE_GUIDES.md`
- `MOBILE_READER_DESIGN.md` → 已整合到 `STYLE_GUIDES.md` 和 `PAGES_DESIGN.md`
- `YOUMIND_STYLE_ANALYSIS.md` → 已整合到 `STYLE_GUIDES.md`
- `STITCHUIUX_IMPLEMENTATION.md` → 已整合到 `PAGES_DESIGN.md`
- `UI_UX_REVIEW.md` → 已整合到 `DESIGN_SYSTEM.md`
- `FIGMA_DESIGN_BRIEF.md` → 保留作为Figma设计需求参考

---

## 🎯 快速导航

### 我想了解...

- **整体设计系统** → 查看 [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)
- **某个页面的设计** → 查看 [PAGES_DESIGN.md](./PAGES_DESIGN.md)
- **风格指南（Logseq/Mobile Reader/YouMind）** → 查看 [STYLE_GUIDES.md](./STYLE_GUIDES.md)
- **设计变更历史** → 查看 [CHANGELOG.md](./CHANGELOG.md)
- **Figma设计需求** → 查看 [FIGMA_DESIGN_BRIEF.md](./FIGMA_DESIGN_BRIEF.md)

---

## 📋 当前实现状态

### ✅ 已实现的页面

- ✅ **Home** (`/`) - YouMind Boards风格
- ✅ **Board** (`/board/:id`) - YouMind风格，三栏布局
- ✅ **Journals** (`/journals`) - Logseq风格，日期日记系统
- ✅ **Notes** (`/notes`) - Logseq风格，知识库编辑器
- ✅ **Library** (`/library`) - Mobile Reader风格，阅读管理
- ✅ **Daily Review** (`/daily-review`) - Mobile Reader风格，每日回顾
- ✅ **Graph** (`/graph`) - 力导向图，知识图谱

### ⚠️ 部分实现的页面

- ⚠️ **AI** (`/ai`) - AI对话界面，功能待完善

### 📋 计划中的页面

- 📋 **Whiteboard** - Heptabase风格白板

---

## 🎨 设计风格概览

NoteMind使用三种主要设计风格，根据不同页面场景应用：

1. **Logseq风格** - 极简、文本优先、大纲结构
   - 应用：Notes页面、Journals页面

2. **Mobile Reader风格** - 阅读友好、专业、温暖色调
   - 应用：Library页面、Daily Review页面

3. **YouMind风格** - 简约、现代、Apple风格、实时预览
   - 应用：Home页面、Board页面

详细风格指南请查看 [STYLE_GUIDES.md](./STYLE_GUIDES.md)。

---

## 🔄 文档维护

### 何时更新文档

- 页面实现状态改变时 → 更新 `PAGES_DESIGN.md`
- 设计系统变更时 → 更新 `DESIGN_SYSTEM.md`
- 新增风格规范时 → 更新 `STYLE_GUIDES.md`
- 有UI/UX改进时 → 更新 `CHANGELOG.md`

### 文档更新原则

1. **保持核心文档最新** - DESIGN_SYSTEM.md、PAGES_DESIGN.md、STYLE_GUIDES.md 应该反映当前实现状态
2. **避免重复** - 信息只在一个地方维护，其他文档引用
3. **及时更新** - 代码实现改变时，及时更新对应文档

---

## 📞 相关资源

- **产品文档**: `../product/`
- **技术文档**: `../technical/`
- **用户文档**: `../user/`

---

**文档维护者**: 开发团队  
**最后审查**: 2024-01-22
