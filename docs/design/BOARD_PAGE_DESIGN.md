# Board页面设计文档（SN(A)CK系统 + YouMind风格）

> **参考**：YouMind Board页面 + SN(A)CK系统概念

---

## 🎯 Board页面定位

### 核心概念

**Board = Area（知识领域）**

Board不是功能模块，而是用户创建的知识领域容器，用于收集和组织该领域相关的所有材料。

### 页面功能

1. **Materials收集**：统一展示该Area相关的Sources、Notes、Concepts
2. **AI辅助**：右侧AI Chatbot，基于Board内容进行对话和创作
3. **知识组织**：通过SN(A)CK系统组织知识，支持原子化创作

---

## 📐 页面布局（三栏布局）

### 整体结构

```
┌─────────────────────────────────────────────────────────────┐
│  [左侧栏]  │  [中间Materials]  │  [右侧AI Chatbot]          │
│  200-240px │  自适应宽度       │  300-400px                 │
└─────────────────────────────────────────────────────────────┘
```

---

## 左侧栏设计

### 布局结构

```
┌─────────────────────┐
│  [搜索图标]         │
│  [魔法棒图标]       │
│                     │
│  Board名称          │
│  "Programming"      │
│                     │
│  AI Chat记录        │
│  ─────────────────  │
│  • Chat 1           │
│  • Chat 2           │
│  • Chat 3           │
│                     │
│  [+ New Chat]       │
└─────────────────────┘
```

### 详细设计

#### 1. 顶部操作区
- **搜索图标**：点击打开全局搜索
- **魔法棒图标**：AI快捷操作（生成摘要、创建Outline等）

#### 2. Board信息
- **Board名称**：大号字体，可编辑
- **Board描述**（可选）：简短说明

#### 3. AI Chat记录列表
- **标题**："AI Chat 记录" 或 "Recent Chats"
- **列表项**：
  - 显示对话标题或前几个字
  - 点击展开对话详情
  - 支持删除、重命名
- **新建按钮**："+ New Chat"

---

## 中间区域：Materials

### 布局结构

```
┌─────────────────────────────────────┐
│  Materials                           │
│  [搜索框] [+]                        │
│                                      │
│  ┌──────────┐  ┌──────────┐         │
│  │ [缩略图] │  │ [缩略图] │         │
│  │ 标题     │  │ 标题     │         │
│  │ 📄 Article│  │ ✏️ Note │         │
│  │ 2h ago   │  │ 1d ago   │         │
│  └──────────┘  └──────────┘         │
│                                      │
│  ┌──────────┐  ┌──────────┐         │
│  │ [缩略图] │  │ [缩略图] │         │
│  │ 标题     │  │ 标题     │         │
│  │ 🧠 Concept│  │ 📹 Video │         │
│  │ 3d ago   │  │ 5h ago   │         │
│  └──────────┘  └──────────┘         │
│                                      │
│  (竖向网格，响应式列数)              │
└─────────────────────────────────────┘
```

### Materials标题栏

- **标题**："Materials"（大号字体）
- **搜索框**：搜索Materials内容
- **添加按钮**："+" 添加新Material
  - 下拉菜单：Add Source / Add Note / Add Concept

### Materials网格

#### 布局
- **响应式网格**：
  - 桌面：3-4列
  - 平板：2列
  - 移动端：1列
- **竖向滚动**：内容多时支持滚动

#### Material卡片设计

**卡片结构**：
```
┌─────────────────────┐
│  [缩略图区域]       │
│  (60-70%高度)       │
│                     │
│  标题（粗体）        │
│  类型标签 + 时间戳   │
└─────────────────────┘
```

**卡片类型**：

1. **Source卡片**
   - 缩略图：文章封面、视频缩略图、书籍封面
   - 标题：Source标题
   - 标签：📄 Article / 📹 Video / 📚 Book / 🎙️ Podcast
   - 时间戳：创建/更新时间

2. **Note卡片**
   - 缩略图：笔记预览图（文本片段或思维导图）
   - 标题：Note标题
   - 标签：✏️ Fleeting Note / ⚛️ Atomic Note / 🔗 Synthesis Note
   - 时间戳：创建/更新时间

3. **Concept/Topic卡片**
   - 缩略图：概念图、思维导图
   - 标题：Concept名称
   - 标签：🧠 Concept / 📌 Topic / 🎯 Framework
   - 时间戳：创建/更新时间

**卡片交互**：
- **点击**：打开详情/编辑
- **悬停**：显示操作按钮（编辑、删除、添加到创作）
- **拖拽**：可以拖到其他Board或创作中

---

## 右侧栏：AI Chatbot

### 布局结构

```
┌─────────────────────┐
│  [Upgrade] [导航]   │
│                     │
│  AI对话内容区域      │
│  (可滚动)           │
│                     │
│  [长文本输出]        │
│                     │
│  ─────────────────  │
│                     │
│  [Ask anything]     │
│  [+] [🎤] [GPT-4▼] │
│                     │
│  [Overview]         │
│  [Briefing]         │
│  [Blog post]        │
└─────────────────────┘
```

### 详细设计

#### 1. 顶部操作
- **Upgrade按钮**：升级提示（可选）
- **导航箭头**：切换对话历史

#### 2. AI对话区域
- **显示AI回复**：
  - 支持长文本输出
  - Markdown格式支持
  - 代码块高亮
- **上下文**：基于当前Board的所有Materials
- **滚动**：内容多时支持滚动

#### 3. 输入框
- **占位符**："Ask anything"
- **附件按钮**："+" 添加附件
- **语音按钮**：🎤 语音输入
- **模型选择**：下拉选择AI模型（GPT-4/Claude等）

#### 4. 快捷操作
- **Overview**：生成Board概览
- **Briefing digest**：生成简报
- **Blog post**：生成博客文章

---

## 🎨 视觉风格（YouMind + Library风格）

### 色彩系统

- **背景**：`bg-background-light dark:bg-background-dark` (#f8f7f6 / #181411)
- **主色**：`text-primary`（橙色 #ec7f13）
- **次要文字**：`text-accent-dark` (#b9ab9d)
- **边框**：`border-secondary-dark/30` (#393028)

### 字体系统

- **标题**：`font-display`（Newsreader字体）
- **正文**：Inter字体
- **图标**：Material Symbols Outlined

### 卡片样式

- **背景**：白色（浅色模式）/ 深色（暗色模式）
- **边框**：`border-secondary-dark/30`
- **圆角**：`rounded-xl`
- **阴影**：`hover:shadow-lg`
- **过渡**：`transition-all duration-300`

---

## 📊 Materials数据模型

### Material类型

```typescript
type MaterialType = 
  | 'source'      // Source
  | 'note'        // Note (fleeting/atomic/synthesis)
  | 'concept'     // Concept/Topic/Framework
  | 'creation';   // Content Outline

interface Material {
  id: string;
  type: MaterialType;
  title: string;
  thumbnail?: string; // 缩略图URL
  sourceType?: 'article' | 'video' | 'book' | 'podcast' | 'highlight';
  noteType?: 'fleeting' | 'atomic' | 'synthesis';
  knowledgeType?: 'topic' | 'concept' | 'framework' | 'mental-model';
  excerpt?: string; // 摘要/预览文本
  boardId: string; // 所属Board
  createdAt: Date;
  updatedAt: Date;
  metadata: {
    url?: string; // for sources
    author?: string;
    tags?: string[];
  };
}
```

---

## 🔄 交互流程

### 1. 创建Board
- 点击首页"+ New board"
- 输入Board名称（Area名称）
- 选择图标和颜色
- 创建后进入Board页面

### 2. 添加Materials
- 点击Materials区域的"+"
- 选择类型：Source / Note / Concept
- 填写信息或导入
- 自动添加到Materials网格

### 3. 使用AI Chatbot
- 在右侧输入问题
- AI基于Board的Materials回答
- 可以要求生成Overview、Briefing等
- 对话记录保存在左侧列表

### 4. 原子化创作流程
- 从Source创建Atomic Note
- 组合多个Atomic Notes创建Synthesis Note
- 基于Notes创建Concept
- 基于Materials创建Content Outline

---

## 🎯 关键设计要点

### 1. Materials统一展示

**核心**：所有相关内容（Sources、Notes、Concepts）统一在Materials区域展示

**排序方式**：
- 默认：按更新时间（最新在前）
- 可选：按类型、按标签、按相关性

**筛选功能**：
- 按类型筛选（Source/Note/Concept）
- 按标签筛选
- 搜索关键词

### 2. 实时缩略图

**要求**：每个Material卡片都要显示缩略图

**实现方式**：
- **Source**：文章封面、视频缩略图、书籍封面
- **Note**：文本预览图、思维导图
- **Concept**：概念图、框架图

**生成方式**：
- 自动提取（从URL、内容）
- 用户上传
- AI生成（基于内容）

### 3. AI Chatbot集成

**定位**：不是独立功能，而是Board的辅助工具

**功能**：
- 基于Board的Materials进行对话
- 理解上下文（所有Materials）
- 辅助整理和创作
- 生成不同类型的内容（Overview、Briefing、Blog Post）

### 4. 响应式设计

- **桌面**：三栏布局
- **平板**：隐藏右侧栏，可展开
- **移动端**：单栏，底部Tab切换

---

## ✅ 设计检查清单

- [ ] 左侧栏：搜索、Board名称、AI Chat记录
- [ ] 中间区域：Materials标题栏、搜索、添加按钮、网格布局
- [ ] 右侧栏：AI Chatbot完整功能
- [ ] Materials卡片：缩略图、标题、类型标签、时间戳
- [ ] 实时缩略图：所有Material都有预览
- [ ] 响应式布局：适配不同屏幕
- [ ] 交互流畅：点击、悬停、拖拽
- [ ] 风格统一：YouMind + Library风格

---

## 📝 实现优先级

### P0 - 基础Board页面（立即）

1. 三栏布局实现
2. Materials网格展示
3. 基础Material卡片（Source/Note）
4. 左侧栏基础功能

### P1 - AI Chatbot集成（1周内）

5. 右侧AI Chatbot面板
6. 基于Board上下文的AI对话
7. AI Chat记录列表

### P2 - 完整SN(A)CK功能（2-3周）

8. 所有Material类型支持
9. 原子化创作流程
10. 智能关联和推荐

---

**参考**：YouMind Board页面 + SN(A)CK系统概念
