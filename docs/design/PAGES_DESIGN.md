# NoteMind 页面设计文档

> **更新日期**: 2024-01-22  
> **状态**: 反映当前实现状态

本文档整合了所有页面的设计规范，包括已实现和计划中的页面。

---

## 📋 目录

1. [首页 (Home)](#首页-home)
2. [Board详情页](#board详情页)
3. [Journals页面](#journals页面)
4. [Notes页面](#notes页面)
5. [Library页面](#library页面)
6. [Daily Review页面](#daily-review页面)
7. [Graph页面](#graph页面)
8. [AI页面](#ai页面)

---

## 首页 (Home)

**路由**: `/`  
**状态**: ✅ 已实现  
**风格**: YouMind Boards风格

### 设计特点

- **左侧边栏** (w-64):
  - Logo + 品牌名
  - "+ New board" 按钮
  - "Q Search" 搜索框
  - "Boards" 标签
  - Recents列表
  - 用户信息卡片

- **主内容区**:
  - 顶部操作栏：标题 + "New board" + "Create with AI"
  - Recents横向滚动（可选）
  - Tabs: Active / Archived
  - Boards网格（3列响应式）

### Board卡片设计

- **顶部**: 彩色图标（左上）+ 状态徽章（右上）
- **标题**: Board名称（粗体）
- **时间戳**: 最后更新时间
- **底部**: Note缩略图预览（最多3个，超过显示+N）
- **Hover**: 显示菜单按钮（Edit, Favorite, Archive, Delete）

### 颜色系统

- 背景: `bg-background-light dark:bg-background-dark`
- 主色: `text-primary` (#ec7f13 橙色)
- 卡片: 白色背景，圆角 `rounded-xl`，阴影

---

## Board详情页

**路由**: `/board/:id`  
**状态**: ✅ 已实现  
**风格**: YouMind Board风格 + SN(A)CK系统

### 布局结构

**三栏布局**:

1. **左侧栏** (200-240px):
   - 搜索图标
   - 魔法棒图标（AI快捷操作）
   - Board名称（可编辑）
   - AI Chat记录列表
   - "+ New Chat" 按钮

2. **中间区域** (Materials，自适应):
   - "Materials" 标题
   - 搜索框 + "+" 添加按钮
   - Materials网格（竖向）
     - Source卡片（📄 Article, 📹 Video, 📚 Book）
     - Note卡片（✏️ Fleeting, ⚛️ Atomic, 🔗 Synthesis）
     - Concept卡片（🧠 Concept, 📌 Topic）

3. **右侧栏** (AI Chatbot, 300-400px):
   - Upgrade按钮（可选）
   - AI对话内容区域（可滚动）
   - 输入框："Ask anything"
   - 快捷操作：Overview, Briefing, Blog post

### Materials卡片设计

- **缩略图**: 文章封面/视频缩略图/笔记预览
- **标题**: Material标题
- **标签**: 类型标签（📄 Article等）
- **时间戳**: 创建/更新时间

### 设计要点

- 背景: `bg-background-light dark:bg-background-dark`
- 主色: `text-primary`（橙色）
- 卡片: 白色背景，圆角，柔和阴影
- 实时缩略图: 所有Material都要有缩略图预览

---

## Journals页面

**路由**: `/journals` 和 `/journals/daily/:date`  
**状态**: ✅ 已实现  
**风格**: Logseq风格 + 日期导航

### 定位

**Journals = 日期为基础的日记系统**（类似Logseq的Daily Notes）

### 布局结构

**全屏布局**:

1. **顶部Header**:
   - Logo + 返回链接
   - 日期显示
   - 标题

2. **左侧边栏** (JournalSidebar):
   - 日期导航（最近30天）
   - 快速跳转到今天

3. **主内容区** (LogseqContent):
   - 日期标题（大号，粗体）
   - 块编辑器（支持嵌套）
   - 支持双向链接 `[[]]`、标签 `#`、块引用 `(())`

### 数据模型

```typescript
Journal extends Page {
  journalDate: string;      // YYYY-MM-DD（必需）
  journalType: 'daily' | 'weekly' | 'project' | 'custom';
  linkedSourceIds?: string[];
  linkedHighlightIds?: string[];
}
```

### 设计要点

- 背景: 纯白 `#FFFFFF`（浅色模式）
- 文字: 深灰 `#333333`
- 链接: 蓝色 `#2563EB`
- 大纲结构: 每级缩进24px

---

## Notes页面

**路由**: `/notes`  
**状态**: ✅ 已实现  
**风格**: Logseq风格

### 定位

**Notes = 通用的笔记页面系统**（知识库编辑器）

### 布局结构

**三栏布局**:

1. **左侧边栏** (LogseqSidebar, 260px):
   - 导航菜单（Journals, Whiteboards, All pages, Graph view）
   - 收藏区域（可折叠）
   - 最近页面（可折叠）
   - 搜索功能
   - 底部："+ Create" 按钮

2. **主内容区** (LogseqContent):
   - 日期/页面标题（36px，粗体）
   - 块编辑器（支持嵌套）
   - 最大宽度：900px，居中
   - 支持双向链接、标签、块引用

3. **右侧面板** (LogseqReferences, 320px):
   - 链接引用列表
   - 页面属性
   - 图谱预览（可选）

### 设计要点

- 背景: 纯白 `#FFFFFF`
- 文字: 深灰 `#333333`
- 链接: 蓝色 `#2563EB`
- 选中状态: 浅灰背景 `#F5F5F5`
- 大纲结构: 每级缩进24px

### 与Journals的区别

- **Journals**: 按日期自动创建，主要用于日常记录
- **Notes**: 手动创建任意页面，主要用于知识管理

---

## Library页面

**路由**: `/library`  
**状态**: ✅ 已实现  
**风格**: Mobile Reader风格

### 布局结构

**三栏布局**:

1. **左侧边栏** (w-64):
   - Logo和标题
   - 导航菜单（Recent, Voice Notes, Reading List, Highlights, Tags）
   - 底部：New Capture按钮 + 用户信息

2. **中间内容列表** (w-80):
   - 筛选标签（All, Voice, Books）
   - 内容卡片列表
   - 选中卡片：左侧橙色边框（border-l-4）

3. **右侧阅读区域** (flex-1):
   - 面包屑导航
   - 文章标题（text-4xl）
   - 元数据（Source, Date）
   - 阅读内容（text-lg, leading-relaxed）
   - 高亮区域（左侧橙色边框，背景primary/10）
   - 底部操作按钮

### 颜色系统

- 主色: `#ec7f13` (橙色)
- 背景: `#f8f7f6` (浅色) / `#181411` (深色)
- 字体: Newsreader (serif) + Inter (sans-serif)

---

## Daily Review页面

**路由**: `/daily-review`  
**状态**: ✅ 已实现  
**风格**: Mobile Reader风格

### 布局结构

**两栏布局**:

1. **左侧边栏** (w-64):
   - Logo和同步状态
   - 导航菜单
   - 性能统计（Total Highlights, Current Streak）
   - 底部：New Capture按钮 + 用户信息

2. **主内容区**:
   - 进度标题和进度条
   - 回顾卡片（网格布局：封面图 + 内容）
   - 高亮文本（text-2xl md:text-3xl, italic）
   - 三个操作按钮（Discard, Add to Journal, Keep in Rotation）
   - 底部导航（Previous/Next + 进度点）

### 设计要点

- 高亮区域: 左侧橙色边框，背景primary/10
- 按钮: 圆角 `rounded-full`，阴影 `shadow-lg`
- 卡片: 圆角 `rounded-xl`，柔和阴影

---

## Graph页面

**路由**: `/graph`  
**状态**: ✅ 已实现  
**风格**: 力导向图

### 功能特点

- **图谱视图**:
  - 全屏画布，支持缩放、拖拽
  - 节点：页面/块
  - 连接线：双向链接关系
  - 节点大小：根据连接数或重要性

- **交互功能**:
  - 点击节点：跳转到对应页面
  - Hover节点：显示预览信息
  - 搜索节点：高亮显示
  - 筛选：按标签、时间等

- **工具栏**:
  - 搜索框
  - 筛选器
  - 视图切换（力导向图 / 层级图）
  - 缩放控制

### 设计要点

- 深色背景（可选），突出节点
- 节点颜色：根据类型或标签
- 连接线：有方向性，可显示权重
- 动画：节点移动、连接形成

---

## AI页面

**路由**: `/ai`  
**状态**: ⚠️ 部分实现  
**风格**: AI对话界面

### 功能特点

- **对话界面**:
  - 聊天式界面
  - 消息气泡：用户/AI区分
  - 输入框：支持多行、Markdown

- **功能入口**:
  - 快速操作：总结、改写、扩展、翻译
  - 上下文选择：选择当前页面/块作为上下文
  - 模型切换：OpenAI / Claude / Ollama

### 设计要点

- AI感：紫色主题，渐变效果
- 加载状态：打字动画
- 流式输出：逐字显示

---

## 📐 通用设计规范

### 全屏布局页面

以下页面使用全屏布局（不显示主Layout）:
- `/notes` 和 `/notes/*`
- `/library`
- `/daily-review`
- `/board/:id`
- `/journals` 和 `/journals/*`

### 响应式设计

- **桌面端** (≥1024px): 完整布局，侧边栏固定
- **平板端** (768px-1023px): 侧边栏可折叠
- **移动端** (<768px): 底部Tab Bar，单列布局

### 颜色系统

参考 [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) 中的颜色系统。

---

**文档维护**: 当页面实现状态改变时，请及时更新本文档。
