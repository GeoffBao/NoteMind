# NoteMind Figma 设计需求文档

> **文档版本**: v1.0  
> **创建日期**: 2026-01-22  
> **目标**: 为Figma设计师提供完整的设计需求，包含产品定位、功能模块、设计风格、页面需求和交付物要求

---

## 📋 项目背景

### 产品定位

**NoteMind** 是一个**五合一知识管理平台**，整合以下5个成熟产品的核心功能：

1. **Heptabase** - 白板可视化、知识图谱
2. **Tana** - 快速捕获、AI自动分类
3. **YouMind** - AI分析、内容采集、创作
4. **Logseq** - Markdown编辑、双向链接、查询
5. **Readwise** - 阅读管理、高亮、RSS

### 核心价值主张

**不是**做5个产品的"平替"，**而是**做"基于SN(A)CK系统的知识工作流一体化解决方案"。

**SN(A)CK系统**：
- **📚 Sources**：podcast, article, video, highlight, book, Journal note
- **✏️ Notes**：fleeting note, atomic note, synthesis note
- **🧑‍🎨 Creation**：content outline（创作大纲）
- **🧠 Knowledge**：area, topic, concept (framework, mental model)

**Board = Area**：Board对应知识领域，收集该area相关的所有source、topic、note、concept，统一在"Materials"区域展示。

**知识工作流**：
```
SN(A)CK知识工作流：
  Sources → Notes → Knowledge → Creation
    ↓        ↓         ↓          ↓
  Readwise Tana    Logseq    YouMind
              Heptabase (可视化)
```

**详细设计文档**：请参考 [SN(A)CK_SYSTEM.md](../product/SN(A)CK_SYSTEM.md)

### 目标用户

**核心用户**：知识工作者（研究员、作家、产品经理、咨询师）
- 需要管理大量信息
- 需要连接不同知识点
- 需要AI辅助增强
- 重视数据隐私（本地优先）

**次要用户**：学生、重度知识管理用户

---

## 🎯 设计目标

### 核心设计原则

1. **专业但不失亲和** - 面向知识工作者，需要专业感，但不能太冷
2. **功能强大但易于使用** - 5个功能整合，但界面要清晰
3. **现代知识工作台** - 区别于传统笔记工具，要有"工作台"的感觉
4. **品牌识别度** - 要有独特的视觉语言，不能是"另一个shadcn应用"

### 设计挑战

- **信息架构**：5个功能如何组织，不显得混乱
- **工作流表达**：如何用视觉表达"一体化工作流"
- **功能优先级**：如何区分主要功能和次要功能
- **品牌差异化**：如何在竞品中脱颖而出

---

## 🎨 设计风格方向

### 推荐风格：**"Logseq风格的知识工作台"**

**重要更新**：基于用户需求，首页设计应**主要参考Logseq的视觉风格和布局**，同时融入NoteMind的五合一功能特色。

参考竞品但要有差异化：

| 竞品 | 风格特点 | NoteMind定位 |
|------|---------|-------------|
| **Logseq** ⭐ | 极简、文本优先、大纲结构、干净留白 | **主要参考**：采用Logseq的布局和色彩，但功能更全 |
| Heptabase | 深色、图表化、专业 | 更轻量、更易用 |
| Tana | 快速、轻量、AI感 | 功能更全、更专业 |
| Obsidian | 暗色、专业、可定制 | 更易用、更直观 |
| Notion | 现代、多彩、友好 | 更专业、更聚焦 |

### Logseq风格核心特征（必须参考）

1. **布局结构**
   - 左侧边栏：导航菜单，白色背景
   - 主内容区：大纲式结构（outliner），纯白背景
   - 清晰的层次和留白

2. **色彩系统**（参考Logseq）
   - **背景**：纯白色 `#FFFFFF`（主内容区）
   - **文字**：深灰色 `#333333` 或 `#2D3748`（主要文字）
   - **链接**：蓝色 `#0066CC` 或 `#2563EB`（内部链接 `[[]]`、标签 `#`、URL）
   - **选中状态**：浅灰色 `#F5F5F5` 或 `#E5E7EB`（导航项选中）
   - **复选框**：浅蓝色 `#60A5FA`（已完成状态）
   - **边框**：极浅灰色 `#E5E7EB`（分隔线）

3. **排版特点**
   - 大纲式结构（缩进表示层级）
   - 大号日期标题（如 "Jan 22nd, 2026"）
   - 清晰的章节分隔（Todos, Capture等）
   - 大量留白，内容聚焦

4. **交互元素**
   - 复选框（方形，未选中为空心，选中为浅蓝色填充）
   - 内部链接：`[[页面名]]` 蓝色显示
   - 标签：`#标签名` 蓝色显示
   - URL：蓝色可点击

### 视觉风格要求

#### 1. 色彩系统（Logseq风格）

**主背景色**（参考Logseq）
- Background: `#FFFFFF` (**纯白色**，主内容区背景)
- Sidebar Background: `#FFFFFF` (侧边栏背景)

**文字颜色**（参考Logseq）
- Foreground: `#333333` 或 `#2D3748` (主要文字，深灰色)
- Muted: `#64748B` 或 `#718096` (次要文字，中灰色)
- Light: `#A0AEC0` (辅助文字，浅灰色)

**链接和交互色**（参考Logseq）
- Link: `#0066CC` 或 `#2563EB` (内部链接 `[[]]`、标签 `#`、URL)
- Link Hover: `#0052A3` (链接悬停)
- Internal Link: `#2563EB` (双向链接显示)

**选中和状态色**（参考Logseq）
- Selected: `#F5F5F5` 或 `#E5E7EB` (导航项选中背景，浅灰色)
- Checkbox Checked: `#60A5FA` (复选框选中，浅蓝色)
- Border: `#E5E7EB` (边框、分隔线，极浅灰色)

**功能色**（NoteMind特有）
- AI Accent: `#A855F7` (AI功能，紫色，可选)
- Success: `#10B981` (成功状态，绿色)
- Warning: `#F59E0B` (警告，橙色)
- Error: `#EF4444` (错误，红色)

**暗色模式**（后续支持）
- Background: `#0F172A`
- Foreground: `#F1F5F9`
- Card: `#1E293B`

#### 2. 字体系统

**主字体：Inter**
- 现代、易读、专业
- 备选：SF Pro (macOS), Segoe UI (Windows)

**字体层级**
```
H1: 40px / 700 / line-height: 1.2  (页面标题)
H2: 32px / 600 / line-height: 1.3  (区块标题)
H3: 24px / 600 / line-height: 1.4  (卡片标题)
H4: 20px / 500 / line-height: 1.5  (小标题)
Body: 16px / 400 / line-height: 1.6  (正文)
Small: 14px / 400 / line-height: 1.5  (辅助文字)
Caption: 12px / 400 / line-height: 1.4  (说明文字)
```

#### 3. 间距系统

**基础单位：4px**

```
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
2xl: 48px
3xl: 64px
```

#### 4. 圆角系统

```
none: 0px
sm: 4px
md: 8px
lg: 12px
xl: 16px
full: 9999px
```

#### 5. 阴影系统

```
sm: 0 1px 2px 0 rgba(0,0,0,0.05)
md: 0 4px 6px -1px rgba(0,0,0,0.1)
lg: 0 10px 15px -3px rgba(0,0,0,0.1)
xl: 0 20px 25px -5px rgba(0,0,0,0.1)
```

---

## 📐 核心页面需求

### 优先级说明

- **P0** - 必须设计（MVP核心页面）
- **P1** - 重要页面（功能完善）
- **P2** - 后续迭代（体验优化）

---

### 1. 首页 / Homepage (P0) - **YouMind风格（Boards列表）**

**重要更新**：首页应该展示用户创建的**Boards（知识领域）**，而不是功能模块。

**Board = Area（知识领域）**：每个Board是一个知识领域容器，收集该领域相关的所有Materials（Sources、Notes、Concepts）。

**目标**：参考YouMind的Boards界面风格，展示用户创建的知识领域Boards

**核心需求**（参考YouMind Boards页面）：

1. **左侧边栏**（参考YouMind）
   - **Logo和品牌**：NoteMind logo + 名称
   - **主要操作**：
     - "+ New board" 按钮（深色背景，白色文字）
     - "Q Search" 搜索框
     - "Boards" 标签
   - **分类列表**：
     - "All"（所有Boards）
     - "已上线"（已完成的Boards）
     - "孵化中"（开发中的Boards）
   - **Recents**：
     - 最近访问的Boards列表
   - **底部**：
     - 用户信息
     - 设置按钮

2. **主内容区**（参考YouMind Boards页面）
   - **顶部操作栏**：
     - "Boards" 大标题
     - "+ New board" 按钮
     - "Create with AI" 按钮
   - **Recents横向滚动**（可选）：
     - 最近Boards的缩略图卡片
     - 横向滚动展示
   - **Tabs**：
     - "Active"（活跃的Boards）
     - "Archived"（归档的Boards）
   - **Boards网格**：
     - 响应式网格布局（3-4列）
     - 每个Board卡片包含：
       - **顶部**：彩色图标（左上角）、状态徽章（右上角）
       - **标题**：Board名称（粗体）
       - **时间戳**：最后更新时间
       - **底部缩略图区域**：显示该Board内保存的note缩略图（实时显示）
         - 最多显示3个缩略图
         - 超过3个显示 "+N"
         - 缩略图可以是文本预览、图片、链接预览等
       - **省略号菜单**（hover显示）：Edit、Favorite、Archive、Delete

3. **设计要点**（参考YouMind风格）
   - **纯白背景**：主内容区 `#FFFFFF`
   - **卡片设计**：圆角、柔和阴影、hover效果
   - **彩色图标**：每个Board有独特的彩色图标（橙色、蓝色、紫色等）
   - **实时缩略图**：Board卡片底部显示内部note的缩略图预览
   - **响应式网格**：自适应列数
   - **Apple风格**：简约、现代、流畅

**布局建议**（YouMind风格）：
```
┌──────────┬──────────────────────────────────┐
│ 侧边栏    │  主内容区（纯白背景）              │
│          │                                   │
│ NoteMind │  Boards                           │
│          │  [+ New board] [Create with AI]   │
│ + New    │                                   │
│ Q Search │  Recents (横向滚动)               │
│ Boards   │  [Board1] [Board2] [Board3]       │
│          │                                   │
│ All      │  [Active] [Archived]              │
│ 已上线   │  ─────────────────                │
│ 孵化中   │                                   │
│          │  ┌──────┐  ┌──────┐  ┌──────┐    │
│ Recents  │  │[图标]│  │[图标]│  │[图标]│    │
│ • Board1 │  │标题  │  │标题  │  │标题  │    │
│ • Board2 │  │2h ago│  │1d ago│  │3h ago│    │
│          │  │[缩略]│  │[缩略]│  │[缩略]│    │
│          │  │图预览│  │图预览│  │图预览│    │
│          │  └──────┘  └──────┘  └──────┘    │
└──────────┴──────────────────────────────────┘
```

**关键设计规范**：
- 左侧边栏宽度：240-280px
- 主内容区：自适应宽度，最大1400px
- Board卡片：圆角 `rounded-xl`，阴影 `shadow-lg`
- 缩略图区域：高度60-80px，横向排列
- 图标：彩色，大小24-32px
- 字体：Inter，标题粗体

---

### 2. Board详情页面 / Board Detail (P0) - **YouMind风格**

**目标**：参考YouMind的Board页面，实现SN(A)CK系统的Materials展示和AI Chatbot

**核心概念**：
- **Board = Area（知识领域）**
- Board内收集该area相关的所有Sources、Notes、Concepts
- 统一在"Materials"区域展示
- 右侧AI Chatbot基于Board内容进行对话

**核心需求**（参考YouMind Board页面）：

1. **三栏布局**
   - **左侧栏**（200-240px）：
     - 搜索图标、魔法棒图标（AI快捷操作）
     - Board名称（可编辑）
     - AI Chat记录列表
     - "+ New Chat" 按钮
   
   - **中间区域**（Materials，自适应宽度）：
     - "Materials" 标题
     - 搜索框 + "+" 添加按钮
     - Materials网格（竖向显示）
       - Sources卡片（文章、视频、书籍等）
       - Notes卡片（fleeting/atomic/synthesis）
       - Concepts卡片（topic/concept/framework）
       - 每个卡片显示：缩略图、标题、类型标签、时间戳
   
   - **右侧栏**（AI Chatbot，300-400px）：
     - Upgrade按钮（可选）
     - AI对话内容区域（可滚动）
     - 输入框："Ask anything"
     - 快捷操作：Overview、Briefing、Blog post

2. **Materials卡片设计**
   - **Source卡片**：
     - 缩略图：文章封面、视频缩略图、书籍封面
     - 标题：Source标题
     - 标签：📄 Article / 📹 Video / 📚 Book
     - 时间戳：创建/更新时间
   
   - **Note卡片**：
     - 缩略图：笔记预览图（文本片段）
     - 标题：Note标题
     - 标签：✏️ Fleeting / ⚛️ Atomic / 🔗 Synthesis
     - 时间戳：创建/更新时间
   
   - **Concept卡片**：
     - 缩略图：概念图、思维导图
     - 标题：Concept名称
     - 标签：🧠 Concept / 📌 Topic
     - 时间戳：创建/更新时间

3. **设计要点**（参考YouMind + Library风格）
   - **背景**：`bg-background-light dark:bg-background-dark`
   - **主色**：`text-primary`（橙色）
   - **卡片**：白色背景，圆角，柔和阴影
   - **实时缩略图**：所有Material都要有缩略图预览
   - **竖向布局**：Materials竖向网格，响应式列数

**布局建议**（YouMind风格）：
```
┌──────────┬──────────────────────┬──────────────┐
│ 左侧栏    │  Materials区域       │ AI Chatbot   │
│          │                      │              │
│ [搜索]   │  Materials            │ [Upgrade]    │
│ [魔法棒] │  [搜索] [+]           │              │
│          │                      │ AI对话内容   │
│ Board名  │  ┌──────┐ ┌──────┐   │ (可滚动)     │
│          │  │[缩略]│ │[缩略]│   │              │
│ AI Chat  │  │图]   │ │图]   │   │ [Ask...]    │
│ • Chat1  │  │标题  │ │标题  │   │ [+] [🎤]    │
│ • Chat2  │  │📄 Art│ │✏️ Note│   │              │
│          │  │2h ago│ │1d ago│   │ [Overview]  │
│ + New    │  └──────┘ └──────┘   │ [Briefing]  │
└──────────┴──────────────────────┴──────────────┘
```

**详细设计文档**：请参考 [BOARD_PAGE_DESIGN.md](./BOARD_PAGE_DESIGN.md)

---

### 3. 导航栏 / Navigation (P0)

**目标**：清晰的核心功能导航

**核心需求**：

1. **顶部导航栏**
   - 左侧：Logo + "NoteMind"（可点击返回首页）
   - 中间：核心功能导航（图标+文字，始终可见）
     - 首页（Boards列表）
     - Library（阅读管理）
     - Daily Review（每日回顾）
     - Logseq（编辑器）
     - 图谱（知识图谱）
     - AI（AI助手）
   - 右侧：用户头像/设置

2. **设计要点**
   - 核心导航始终可见，不隐藏文字
   - Active状态明显（背景色+文字色变化）
   - Hover效果流畅
   - 响应式：移动端改为底部Tab Bar

**布局建议**：
```
┌─────────────────────────────────────────┐
│ NoteMind  [首页] [Library] [图谱] [AI] │
│            └─ 核心功能导航              │
└─────────────────────────────────────────┘
```

---

### 3. 编辑器页面 / Editor (P0)

**目标**：双模式编辑器（块编辑 + Markdown），支持双向链接

**核心需求**：

1. **编辑器布局**
   - 左侧：页面列表/大纲（可折叠）
   - 中间：编辑器主区域（最大宽度1200px，居中）
   - 右侧：AI助手面板/反向链接面板（可折叠）

2. **编辑器工具栏**
   - 顶部：模式切换（块编辑 / Markdown）
   - 格式化工具：粗体、斜体、链接、代码等
   - 快捷键提示

3. **块编辑模式**
   - 每个块独立，可拖拽排序
   - 支持嵌套块
   - 块引用显示 `(())`
   - 双向链接显示 `[[]]`

4. **Markdown模式**
   - 代码编辑器风格
   - 实时预览（可选）
   - 语法高亮

5. **设计要点**
   - 专注内容，减少干扰
   - 支持全屏模式
   - 快捷键提示（Cmd+B, Cmd+I等）
   - 选中文本显示快速操作菜单

---

### 4. 知识图谱页面 / Graph (P0)

**目标**：可视化知识网络，基于双向链接自动生成

**核心需求**：

1. **图谱视图**
   - 全屏画布，支持缩放、拖拽
   - 节点：页面/块
   - 连接线：双向链接关系
   - 节点大小：根据连接数或重要性

2. **交互功能**
   - 点击节点：跳转到对应页面
   - Hover节点：显示预览信息
   - 搜索节点：高亮显示
   - 筛选：按标签、时间等

3. **工具栏**
   - 搜索框
   - 筛选器
   - 视图切换（力导向图 / 层级图）
   - 缩放控制

4. **设计要点**
   - 深色背景（可选），突出节点
   - 节点颜色：根据类型或标签
   - 连接线：有方向性，可显示权重
   - 动画：节点移动、连接形成

---

### 5. 快速捕获 / Quick Capture (P1)

**目标**：一键捕获内容，AI自动分类

**核心需求**：

1. **捕获弹窗**（Cmd+K触发）
   - 居中弹窗，半透明背景
   - 输入框：支持文本、链接、图片
   - 快速操作：保存到Inbox、添加标签、选择文件夹

2. **Inbox页面**
   - 待处理内容列表
   - AI建议：自动标签、分类建议
   - 批量操作：归档、删除、移动到文件夹

3. **设计要点**
   - 快速、轻量，不打断工作流
   - AI建议明显但不干扰
   - 支持键盘导航

---

### 6. AI助手页面 / AI Assistant (P1)

**目标**：AI对话、内容分析、创作辅助

**核心需求**：

1. **对话界面**
   - 聊天式界面
   - 消息气泡：用户/AI区分
   - 输入框：支持多行、Markdown

2. **功能入口**
   - 快速操作：总结、改写、扩展、翻译
   - 上下文选择：选择当前页面/块作为上下文
   - 模型切换：OpenAI / Claude / Ollama

3. **侧边栏集成**（编辑器内）
   - 可折叠侧边栏
   - 选中文本快速AI操作
   - 自动标签生成

4. **设计要点**
   - AI感：紫色主题，渐变效果
   - 加载状态：打字动画
   - 流式输出：逐字显示

---

### 7. 阅读管理 / Reading (P1)

**目标**：RSS订阅、高亮提取、稍后读

**核心需求**：

1. **阅读列表**
   - 文章卡片：标题、摘要、来源、时间
   - 状态：未读/已读/稍后读
   - 标签/分类

2. **阅读器**
   - 文章内容展示
   - 高亮功能
   - 笔记关联

3. **RSS管理**
   - 订阅源列表
   - 添加/删除订阅
   - 更新频率设置

4. **设计要点**
   - 阅读友好：合适的行高、字间距
   - 高亮明显：颜色区分
   - 笔记关联：侧边栏显示

---

### 8. 白板页面 / Whiteboard (P2)

**目标**：Heptabase风格白板，块引用到画布

**核心需求**：

1. **画布**
   - 无限画布，支持缩放、拖拽
   - 网格背景（可选）

2. **元素**
   - 文本块
   - 块引用（从编辑器拖入）
   - 连接线
   - 分组框

3. **工具栏**
   - 添加元素
   - 选择工具
   - 连接工具
   - 模板库

4. **设计要点**
   - 类似Heptabase但更轻量
   - 支持块引用，与编辑器联动
   - 导出为图片

---

## 🎭 交互设计需求

### 1. 加载状态

- **骨架屏**：列表加载时显示
- **Spinner**：操作进行中
- **进度条**：长时间操作（如导入数据）

### 2. 空状态

每个页面都要有空状态设计：
- 图标 + 文字说明
- CTA按钮（创建/导入）
- 帮助提示

示例：
```
┌─────────────────────────┐
│  📝 还没有笔记           │
│                          │
│  开始创建你的第一个笔记  │
│  [创建笔记] [导入数据]   │
│                          │
│  或使用 Cmd+K 快速捕获   │
└─────────────────────────┘
```

### 3. 错误状态

- 错误提示：Toast通知
- 错误页面：404、500等
- 表单验证：内联错误提示

### 4. 成功状态

- 操作成功：Toast通知（绿色）
- 同步成功：状态指示器
- 保存成功：自动保存提示

### 5. 快捷键提示

- 导航栏显示快捷键（如"编辑器 (⌘E)"）
- 帮助菜单列出所有快捷键
- 首次使用显示提示（Tooltip）

### 6. 响应式设计

- **桌面**（≥1024px）：完整布局，侧边栏
- **平板**（768px-1023px）：侧边栏可折叠
- **移动端**（<768px）：底部Tab Bar，单列布局

---

## 🎨 组件设计需求

### 必须设计的组件

1. **按钮 Button**
   - 变体：Primary, Secondary, Outline, Ghost, Destructive
   - 尺寸：Small, Medium, Large
   - 状态：Default, Hover, Active, Disabled, Loading

2. **卡片 Card**
   - 变体：Default, Elevated, Bordered
   - 尺寸：Small, Medium, Large
   - 状态：Default, Hover, Selected

3. **输入框 Input**
   - 变体：Text, Textarea, Search
   - 状态：Default, Focus, Error, Disabled

4. **导航 Navigation**
   - 顶部导航栏
   - 侧边栏导航
   - 底部Tab Bar（移动端）

5. **对话框 Dialog/Modal**
   - 变体：Alert, Confirm, Form
   - 尺寸：Small, Medium, Large, Fullscreen

6. **下拉菜单 Dropdown**
   - 变体：Menu, Select, Combobox

7. **标签 Tag/Badge**
   - 变体：Default, Primary, Success, Warning, Error
   - 尺寸：Small, Medium

8. **工具提示 Tooltip**
   - 位置：Top, Bottom, Left, Right
   - 触发：Hover, Click

9. **加载状态 Loading**
   - Spinner
   - Skeleton
   - Progress Bar

10. **空状态 Empty State**
    - 图标 + 文字 + CTA

---

## 📱 页面状态设计

每个页面需要设计以下状态：

1. **加载中** - 骨架屏或Spinner
2. **空状态** - 无数据时的引导
3. **错误状态** - 错误提示和恢复
4. **正常状态** - 有数据时的展示
5. **编辑状态** - 编辑模式
6. **选中状态** - 多选操作

---

## 🎯 设计交付物要求

### 必须交付

1. **设计系统 Design System**
   - 颜色系统（Light + Dark，参考Library风格）
   - 字体系统（Inter + Newsreader）
   - 间距系统
   - 组件库（所有基础组件）

2. **页面设计**（优先级更新）
   - **首页/Boards列表**（P0）- YouMind风格，显示用户创建的Boards，带note缩略图
   - **Board详情页面**（P0）- YouMind风格，三栏布局（左侧导航、中间Materials、右侧AI Chatbot）
   - 导航栏（P0）
   - 编辑器页面（P0）
   - 知识图谱页面（P0）
   - Library页面（P0）- 已有，作为风格参考
   - Daily Review页面（P0）- 已有，作为风格参考
   - 快速捕获（P1）
   - AI助手页面（P1）
   - 白板页面（P2）

3. **交互原型**
   - 关键交互流程（Figma Prototype）
   - 页面跳转
   - 状态变化
   - Board创建流程
   - Materials添加流程
   - AI Chatbot交互流程

4. **设计规范文档**
   - 组件使用说明
   - 间距和布局规则
   - 颜色使用指南
   - SN(A)CK系统设计规范

### 交付格式

- **Figma文件**：组织清晰，使用Auto Layout
- **设计系统**：使用Figma Variables和Components
- **标注**：关键尺寸、颜色、字体需要标注
- **切图**：图标、图片资源导出

### 文件组织建议

```
NoteMind Design/
├── 00_Design System/
│   ├── Colors
│   ├── Typography
│   ├── Spacing
│   └── Components
├── 01_Pages/
│   ├── Homepage
│   ├── Editor
│   ├── Graph
│   └── ...
├── 02_Components/
│   ├── Button
│   ├── Card
│   └── ...
└── 03_Prototypes/
    ├── User Flow 1
    └── User Flow 2
```

---

## 📊 参考资源

### 主要参考（必须）⭐⭐⭐

1. **YouMind Boards页面** - **核心参考**
   - 官网：https://youmind.com/boards
   - **重点关注**：
     - Board卡片设计（带实时note缩略图预览）
     - Board详情页面布局（三栏：左侧导航、中间Materials、右侧AI Chatbot）
     - Materials卡片设计（缩略图、标题、类型标签、时间戳）
     - AI Chatbot集成方式和UI
     - 简约Apple风格（圆角、阴影、色彩）

2. **Library页面**（内部参考）- **风格统一**
   - 路径：http://localhost:3000/library
   - **重点关注**：
     - 字体系统（Inter + Newsreader）
     - 色彩系统（橙色主色、浅灰背景、深灰文字）
     - 左侧边栏设计
     - 卡片样式和交互
     - 整体视觉风格

### 竞品参考

3. **Heptabase**
   - 官网：https://heptabase.com
   - 关注：白板设计、图表可视化

4. **Tana**
   - 官网：https://tana.inc
   - 关注：快速捕获流程、AI集成

5. **Logseq**
   - 官网：https://logseq.com
   - 关注：块编辑器、双向链接、大纲结构

6. **Obsidian**
   - 官网：https://obsidian.md
   - 关注：知识图谱、插件系统

### 设计灵感

- **Linear**：现代、专业、流畅
- **Figma**：工具类产品设计
- **Vercel**：简洁、现代
- **Stripe**：专业、可信

### SN(A)CK系统参考

- **SN(A)CK概念文档**：`docs/product/SN(A)CK_SYSTEM.md`
- **Board页面设计文档**：`docs/design/BOARD_PAGE_DESIGN.md`
- **核心概念**：Board = Area，Materials统一展示Sources/Notes/Concepts

---

## ✅ 设计检查清单

设计完成后，请检查：

- [ ] 所有P0页面都有完整设计
  - [ ] 首页/Boards列表（YouMind风格，带note缩略图）
  - [ ] Board详情页面（三栏布局：Materials + AI Chatbot）
  - [ ] 导航栏
  - [ ] 编辑器页面
  - [ ] 知识图谱页面
- [ ] 设计系统完整（颜色、字体、间距、组件）- 参考Library风格
- [ ] Board卡片设计（带实时note缩略图预览）
- [ ] Materials卡片设计（Source/Note/Concept不同类型）
- [ ] AI Chatbot面板设计（右侧栏）
- [ ] 响应式设计（桌面、平板、移动端）
- [ ] 所有页面状态都有设计（加载、空、错误、正常）
- [ ] 交互原型完整（关键流程）
  - [ ] Board创建流程
  - [ ] Materials添加流程
  - [ ] AI Chatbot交互
- [ ] 暗色模式设计（至少颜色系统）
- [ ] 组件可复用（使用Figma Components）
- [ ] 标注清晰（尺寸、颜色、字体）
- [ ] 切图资源导出
- [ ] 设计规范文档
- [ ] SN(A)CK系统设计规范（Board = Area概念）

---

## 📝 设计注意事项

1. **不要过度设计**：保持简洁，专注功能
2. **一致性优先**：使用设计系统，保持视觉一致
3. **可访问性**：颜色对比度、字体大小符合WCAG标准
4. **性能考虑**：避免过度动画、大图片
5. **开发友好**：使用标准组件，便于实现

---

## 🎯 优先级总结

### Phase 1: MVP核心（立即设计）

1. ✅ 设计系统（颜色、字体、间距、基础组件）- 参考Library风格
2. ✅ **首页/Boards列表**（YouMind风格，Board卡片带note缩略图）
3. ✅ **Board详情页面**（YouMind风格，三栏布局：Materials + AI Chatbot）
4. ✅ 导航栏（核心功能导航）
5. ✅ 编辑器页面（双模式、工具栏）
6. ✅ 知识图谱页面（节点、连接线、交互）

### Phase 2: 功能完善（1-2周后）

6. ✅ 快速捕获（弹窗、Inbox）
7. ✅ AI助手页面（对话界面、侧边栏）
8. ✅ 阅读管理（列表、阅读器）

### Phase 3: 体验优化（后续迭代）

9. ✅ 白板页面
10. ✅ 暗色模式完善
11. ✅ 移动端优化

---

## 📞 联系方式

如有设计问题，请参考：
- 产品需求：`docs/product/PRODUCT_REVIEW.md`
- UI/UX Review：`docs/design/UI_UX_REVIEW.md`
- 设计系统：`docs/design/DESIGN_SYSTEM.md`

---

**祝设计顺利！期待看到NoteMind的独特视觉语言！** 🎨
