# SN(A)CK 系统设计文档

> **核心概念**：SN(A)CK unifies sources, notes, creation, and knowledge into one system for creating your own original content.

---

## 🎯 SN(A)CK 系统概述

### 核心理念

**🔑 Creation is the key to learning**

SN(A)CK系统将知识管理统一为四个核心部分，通过**原子化创作（Atomic Creation）**实现从输入到输出的完整知识工作流。

### 系统组成

SN(A)CK = **S**ources + **N**otes + (**A**tomic Creation) + **C**reation + **K**nowledge

```
┌─────────────────────────────────────────┐
│  SN(A)CK 知识管理系统                   │
│                                         │
│  📚 Sources (来源)                      │
│  ✏️  Notes (笔记)                       │
│  🧑‍🎨 Creation (创作)                    │
│  🧠 Knowledge (知识)                    │
│                                         │
│  A = Atomic Creation (原子化创作)       │
│  核心目的：将知识分解重组为原创内容      │
└─────────────────────────────────────────┘
```

---

## 📚 Sources（来源）

### 定义
所有外部输入的内容源，包括：

- **Podcast** - 播客音频
- **Article** - 文章
- **Video** - 视频（YouTube等）
- **Highlight** - 高亮（来自书籍、文章）
- **Book** - 书籍
- **Journal Note** - 系统内的日记笔记

### 数据模型

```typescript
interface Source {
  id: string;
  type: 'podcast' | 'article' | 'video' | 'highlight' | 'book' | 'journal';
  title: string;
  url?: string;
  content?: string;
  metadata: {
    author?: string;
    publishedAt?: Date;
    duration?: number; // for video/podcast
    coverImage?: string;
    tags?: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}
```

---

## ✏️ Notes（笔记）

### 三种笔记类型

#### 1. Fleeting Note（瞬时笔记）
**定义**：快速捕获的临时笔记，用于记录上下文

**特点**：
- 快速记录，不需要完整思考
- 后续需要整理成Atomic Note
- 可以包含链接、图片、语音

**使用场景**：
- 会议中快速记录
- 阅读时临时想法
- 灵感闪现

#### 2. Atomic Note（原子笔记）
**定义**：独立的、自包含的笔记，分解到最小有意义的单元

**特点**：
- 一个笔记表达一个完整概念
- 易于理解和链接
- 可以与其他笔记组合

**创建方式**：
- 从Fleeting Note整理而来
- 从Source中提取关键概念
- 直接创建

#### 3. Synthesis Note（综合笔记）
**定义**：组合多个笔记，展示连接、模式和知识发展

**特点**：
- 连接多个Atomic Notes
- 发现模式和关系
- 发展更深层的理解

**创建方式**：
- 手动组合相关Atomic Notes
- AI辅助发现关联
- 基于Topic或Concept自动生成

### 数据模型

```typescript
interface Note {
  id: string;
  type: 'fleeting' | 'atomic' | 'synthesis';
  content: string;
  title?: string;
  linkedNoteIds: string[]; // 关联的笔记ID（用于synthesis）
  sourceId?: string; // 来源（如果有）
  boardId?: string; // 所属Board/Area
  tags: string[];
  metadata: {
    createdAt: Date;
    updatedAt: Date;
    atomicLevel?: number; // 原子化程度
  };
}
```

---

## 🧑‍🎨 Creation（创作）

### 定义
**Content Outline**：指导作品主要思想和支持细节的路线图

### 特点
- 不是最终作品，而是创作蓝图
- 可以包含多个Notes和Sources
- 支持AI辅助生成
- 可以导出为文章、视频脚本等

### 数据模型

```typescript
interface Creation {
  id: string;
  title: string;
  type: 'article' | 'video' | 'presentation' | 'book';
  outline: {
    mainIdeas: string[];
    supportingDetails: Array<{
      idea: string;
      notes: string[]; // 引用的Note IDs
      sources: string[]; // 引用的Source IDs
    }>;
  };
  status: 'draft' | 'in-progress' | 'completed';
  boardId?: string; // 所属Board/Area
  createdAt: Date;
  updatedAt: Date;
}
```

---

## 🧠 Knowledge（知识）

### 四个层级

#### 1. Area（领域）
**定义**：广泛的知识领域，知识可能相关的广泛主题

**特点**：
- 最宽泛的知识分类
- 可以包含多个Topics
- 对应NoteMind的**Board**

**示例**：
- Programming（编程）
- Product Management（产品管理）
- AI & Machine Learning（AI与机器学习）

#### 2. Topic（主题）
**定义**：知识或笔记聚焦的特定主题

**特点**：
- 比Area更具体
- 属于某个Area
- 可以包含多个Concepts

**示例**：
- React Hooks（属于Programming Area）
- User Research（属于Product Management Area）

#### 3. Concept（概念）
**定义**：代表特定类别事物或现象的一般想法或抽象

**特点**：
- 基础概念单元
- 可以属于多个Topics
- 可以包含Framework和Mental Model

**示例**：
- State Management（状态管理）
- User Persona（用户画像）

#### 4. Framework / Mental Model（框架/心智模型）
**定义**：
- **Framework**：指导理解和组织特定主题的结构化概念集
- **Mental Model**：帮助理解和预测概念或现象的认知表征

**特点**：
- 更高级的知识结构
- 可以跨多个Concepts
- 用于指导实践

**示例**：
- Jobs-to-be-Done Framework
- First Principles Thinking

### 数据模型

```typescript
interface Knowledge {
  id: string;
  type: 'area' | 'topic' | 'concept' | 'framework' | 'mental-model';
  title: string;
  description?: string;
  parentId?: string; // 父级Knowledge（如Topic属于Area）
  boardId?: string; // 所属Board（Area）
  relatedNoteIds: string[]; // 关联的Notes
  relatedSourceIds: string[]; // 关联的Sources
  metadata: {
    createdAt: Date;
    updatedAt: Date;
  };
}
```

---

## 🎯 Board = Area（知识领域）

### 核心概念

**Board就是Area**，是SN(A)CK系统的核心组织单元。

### Board的功能

1. **收集相关材料**
   - 该Area相关的所有Sources
   - 该Area相关的所有Topics
   - 该Area相关的所有Notes
   - 该Area相关的所有Concepts

2. **统一展示**
   - 所有材料放在"Materials"区域内
   - 竖向显示，类似YouMind风格
   - 每个Material显示缩略图、标题、来源、时间戳

3. **AI辅助**
   - 右侧AI Chatbot
   - 基于Board内容进行对话
   - 辅助创作和知识整理

### Board页面布局（参考YouMind）

```
┌─────────────────────────────────────────────────────────┐
│  [搜索] [魔法棒]                                         │
│                                                          │
│  Board名称: "Programming"                                │
│                                                          │
│  AI Chat记录:                                           │
│  • Skill Allocation Workflow                           │
│  • The future of work when...                           │
│  • AI-friendly 发展趋势...                              │
│                                                          │
│  ─────────────────────────────────────────────────────  │
│                                                          │
│  Materials                                               │
│  [搜索] [+]                                              │
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │ [图片]   │  │ [图片]   │  │ [图片]   │              │
│  │ 标题     │  │ 标题     │  │ 标题     │              │
│  │ 来源     │  │ 来源     │  │ 来源     │              │
│  │ 时间戳   │  │ 时间戳   │  │ 时间戳   │              │
│  └──────────┘  └──────────┘  └──────────┘              │
│                                                          │
│  (竖向网格布局，显示Sources/Notes/Concepts)             │
└─────────────────────────────────────────────────────────┘
```

---

## 📐 Board页面详细设计

### 布局结构（三栏布局）

#### 左侧栏（窄，200-240px）
- **顶部**：搜索图标、魔法棒图标（AI功能）
- **Board名称**：当前Board标题（如"Programming"）
- **AI Chat记录列表**：
  - 显示该Board的AI对话历史
  - 点击可查看对话详情
  - 支持创建新对话

#### 中间区域（主内容区，自适应宽度）
- **Materials标题栏**：
  - "Materials"标题
  - 搜索框
  - "+" 添加按钮
- **Materials网格**：
  - 竖向显示（类似YouMind）
  - 每行显示多个Material卡片
  - 卡片包含：
    - 缩略图（图片/预览）
    - 标题
    - 来源标签（Article/Video/Note等）
    - 时间戳
    - 类型标识（Source/Note/Concept）

#### 右侧栏（AI Chatbot，300-400px）
- **顶部**：Upgrade按钮、导航箭头
- **AI对话区域**：
  - 显示AI回复内容
  - 支持长文本输出
  - 可以生成Overview、Briefing、Blog Post等
- **输入框**：
  - "Ask anything" 占位符
  - "+" 附件按钮
  - 麦克风图标
  - 模型选择（GPT-4/Claude等）

---

## 🎨 Materials卡片设计

### 卡片类型

#### 1. Source卡片
```
┌─────────────────────┐
│  [缩略图/封面]       │
│                      │
│  标题                │
│  📄 Article         │
│  2 hours ago        │
└─────────────────────┘
```

#### 2. Note卡片
```
┌─────────────────────┐
│  [笔记预览图]        │
│                      │
│  笔记标题            │
│  ✏️ Atomic Note     │
│  1 day ago          │
└─────────────────────┘
```

#### 3. Concept/Topic卡片
```
┌─────────────────────┐
│  [概念图/思维导图]   │
│                      │
│  Concept名称         │
│  🧠 Concept         │
│  3 days ago         │
└─────────────────────┘
```

### 卡片交互

- **点击**：打开详情/编辑
- **悬停**：显示更多操作（编辑、删除、添加到创作等）
- **拖拽**：可以拖到其他Board或创作中

---

## 🔄 原子化创作流程

### 流程示意

```
Sources (来源)
    ↓ [提取]
Atomic Notes (原子笔记)
    ↓ [组合]
Synthesis Notes (综合笔记)
    ↓ [组织]
Concepts/Topics (概念/主题)
    ↓ [创作]
Content Outline (创作大纲)
    ↓ [输出]
Original Content (原创内容)
```

### 在Board中的体现

1. **收集阶段**：将Sources添加到Board的Materials
2. **分解阶段**：从Sources创建Atomic Notes
3. **连接阶段**：创建Synthesis Notes，连接相关Atomic Notes
4. **组织阶段**：形成Concepts和Topics
5. **创作阶段**：基于Materials创建Content Outline
6. **输出阶段**：将Outline转化为最终作品

---

## 📊 数据关系

### Board与其他实体的关系

```
Board (Area)
├── Sources (多个)
├── Notes (多个)
│   ├── Fleeting Notes
│   ├── Atomic Notes
│   └── Synthesis Notes
├── Knowledge (多个)
│   ├── Topics
│   ├── Concepts
│   ├── Frameworks
│   └── Mental Models
└── Creations (多个)
    └── Content Outlines
```

### 关联规则

- **Board包含**：该Area相关的所有Sources、Notes、Knowledge、Creations
- **Materials显示**：Sources + Notes + Concepts（按时间或相关性排序）
- **AI Chatbot上下文**：基于当前Board的所有Materials

---

## 🎯 实现优先级

### Phase 1: 基础Board功能（P0）

1. **Board创建和管理**
   - 创建Board（对应Area）
   - Board列表展示
   - Board编辑和删除

2. **Materials基础展示**
   - Materials区域布局
   - 卡片展示（Sources/Notes）
   - 基础筛选和搜索

3. **数据模型**
   - Board表
   - Board与Sources/Notes的关联
   - Materials查询逻辑

### Phase 2: SN(A)CK完整功能（P1）

4. **Notes类型支持**
   - Fleeting Note快速捕获
   - Atomic Note创建和编辑
   - Synthesis Note组合功能

5. **Knowledge层级**
   - Topic创建和管理
   - Concept创建和管理
   - Framework/Mental Model支持

6. **Creation功能**
   - Content Outline创建
   - 基于Materials生成Outline
   - Outline导出

### Phase 3: AI集成和优化（P2）

7. **AI Chatbot集成**
   - 右侧AI对话面板
   - 基于Board上下文的AI回复
   - AI辅助创作

8. **智能关联**
   - AI自动发现Notes关联
   - 自动生成Synthesis Notes
   - 智能推荐相关Materials

---

## 📝 关键设计要点

### 1. Board是Area，不是功能模块

**当前问题**：首页的Board卡片展示的是功能模块（Library、Editor等）

**正确理解**：Board应该是用户创建的知识领域（如"Programming"、"Product Management"）

**建议**：
- 首页展示用户创建的Boards（知识领域）
- 功能模块（Library、Editor等）作为工具入口，不在Board列表中

### 2. Materials统一展示

**核心**：Board内的Materials区域统一展示所有相关内容
- Sources（文章、视频、书籍等）
- Notes（各种类型的笔记）
- Concepts/Topics（知识概念）

**展示方式**：
- 竖向网格布局
- 每个Material显示缩略图
- 支持筛选（按类型、时间、标签）

### 3. AI Chatbot是Board的核心功能

**定位**：不是独立功能，而是Board的辅助工具

**功能**：
- 基于Board的Materials进行对话
- 辅助整理和创作
- 生成Overview、Briefing等

### 4. 原子化创作是核心流程

**重点**：从Sources → Atomic Notes → Synthesis Notes → Creation

**UI体现**：
- 提供明确的转换流程
- 可视化展示笔记关联
- 支持拖拽组合

---

## ✅ 总结

**SN(A)CK系统**为NoteMind提供了统一的知识管理框架：

1. **Sources**：收集外部内容
2. **Notes**：分解为原子单元
3. **Creation**：组合创作
4. **Knowledge**：组织知识结构

**Board = Area**，是这一切的中心容器，通过Materials统一展示，通过AI Chatbot辅助创作。

**关键**：不要将Board理解为功能模块，而是用户的知识领域容器。
