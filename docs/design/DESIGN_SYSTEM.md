# NoteMind 设计系统

## 🎨 品牌视觉语言

### 配色系统

#### 主品牌色：知识蓝
- **Primary**: `#3B82F6` (HSL: 220 90% 56%)
- 使用场景：主要操作、链接、强调、核心功能标识
- 传达：专业、可信、知识

#### 辅助色：AI紫
- **Accent**: `#A855F7` (HSL: 270 91% 65%)
- 使用场景：AI功能、高级功能、特殊标识
- 传达：智能、创新、未来感

#### 成功色：连接绿
- **Success**: `#10B981` (HSL: 142 76% 36%)
- 使用场景：同步状态、完成状态、成功提示
- 传达：连接、完成、积极

#### 背景色
- **Background**: `#F1F5F9` (HSL: 220 14% 96%) - 浅灰蓝
- **Foreground**: `#0F172A` (HSL: 222 47% 11%) - 深蓝灰
- 传达：现代、专业、不刺眼

### 字体系统

#### 主字体：Inter
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

#### 标题层级
- **H1**: 2.5rem (40px) / font-weight: 700 / line-height: 1.2
- **H2**: 2rem (32px) / font-weight: 600 / line-height: 1.3
- **H3**: 1.5rem (24px) / font-weight: 600 / line-height: 1.4
- **H4**: 1.25rem (20px) / font-weight: 500 / line-height: 1.5

#### 正文
- **Body**: 1rem (16px) / font-weight: 400 / line-height: 1.6
- **Small**: 0.875rem (14px) / line-height: 1.5

### 圆角系统
- **默认**: 0.75rem (12px)
- **大**: 1rem (16px)
- **小**: 0.5rem (8px)

---

## 🧩 组件系统

### FeatureCard（功能卡片）

#### 主卡片（Primary）
- 尺寸：大（p-8）
- 图标：h-12 w-12
- 边框：border-2
- 用途：核心功能展示（编辑器、知识图谱）

#### 次卡片（Secondary）
- 尺寸：中（p-6）
- 图标：h-8 w-8
- 边框：border
- 用途：快速入口、系统功能

#### 特性
- Hover效果：shadow-lg + border-primary
- 徽章支持：核心功能、AI增强、快捷键等
- 操作按钮：主要操作 + 次要操作

### Badge（徽章）

#### 变体
- **default**: 主品牌色（知识蓝）
- **accent**: AI紫
- **success**: 连接绿
- **outline**: 边框样式

### EmptyState（空状态）

#### 结构
- 图标（大，圆形背景）
- 标题
- 描述
- 操作按钮（主要 + 次要）

### Skeleton（骨架屏）

用于加载状态，统一动画效果。

---

## 📐 布局系统

### 首页布局

```
┌─────────────────────────────────────────┐
│  Hero Section (标题 + CTA)              │
│                                         │
│  [主要工作区]                           │
│  ┌──────────┐  ┌──────────┐            │
│  │ 编辑器   │  │ 知识图谱 │            │
│  └──────────┘  └──────────┘            │
│                                         │
│  [快速入口]                             │
│  ┌──────────┐  ┌──────────┐            │
│  │ 快速捕获 │  │ AI助手   │            │
│  └──────────┘  └──────────┘            │
│                                         │
│  [系统功能]                             │
│  ┌───┐ ┌───┐ ┌───┐                    │
│  │阅读│ │数据│ │Log│                    │
│  └───┘ └───┘ └───┘                    │
│                                         │
│  [工作流提示]                           │
└─────────────────────────────────────────┘
```

### 导航栏布局

```
┌─────────────────────────────────────────┐
│ NoteMind  [首页] [编辑器] [图谱] [AI]   │
│            └─ 核心功能，始终可见         │
│                                         │
│ [工作空间 ▼] [Research] [Finance] ...   │
│ └─ 用户自定义链接，可折叠               │
└─────────────────────────────────────────┘
```

---

## 🎯 交互规范

### Hover效果
- **卡片**: shadow-lg + border-primary/50
- **按钮**: bg-primary/90
- **链接**: underline + text-primary

### 过渡动画
- **默认**: transition-all
- **颜色**: transition-colors
- **变换**: transition-transform

### 快捷键提示
- 导航项显示快捷键（如 ⌘E）
- 桌面端显示，移动端隐藏

---

## 📱 响应式设计

### 断点
- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px

### 导航栏
- **桌面端**: 水平导航，显示图标+文字+快捷键
- **移动端**: 汉堡菜单，垂直导航

### 卡片布局
- **桌面端**: 多列网格（2-3列）
- **平板**: 2列
- **移动端**: 1列

---

## 🎨 使用指南

### 何时使用主卡片
- 核心功能（编辑器、知识图谱）
- 需要突出展示的功能
- 用户主要工作区

### 何时使用次卡片
- 快速入口
- 系统功能
- 辅助功能

### 何时使用徽章
- 功能标签（核心功能、AI增强）
- 状态标识（新功能、Beta）
- 快捷键提示

### 何时使用空状态
- 新用户引导
- 无数据提示
- 错误恢复

---

## 🚀 实施状态

### ✅ 已完成
- [x] 品牌色系统（知识蓝、AI紫、连接绿）
- [x] 字体系统（Inter + Newsreader）
- [x] 首页重新设计（YouMind Boards风格）
- [x] 导航栏优化（分离核心功能和用户链接）
- [x] 统一卡片组件（FeatureCard）
- [x] 徽章组件（Badge）
- [x] 空状态组件（EmptyState）
- [x] 骨架屏组件（Skeleton）
- [x] Journals页面（Logseq风格）
- [x] Notes页面（Logseq风格）
- [x] Library页面（Mobile Reader风格）
- [x] Daily Review页面（Mobile Reader风格）
- [x] Board页面（YouMind风格）
- [x] Graph页面（力导向图）

### 🔄 进行中
- [ ] 暗色模式完善
- [ ] 动画系统
- [ ] 移动端优化
- [ ] AI页面完善

### 📋 计划中
- [ ] 图标系统优化（统一尺寸、状态变化）
- [ ] 加载状态统一
- [ ] 微交互增强
- [ ] 白板页面（Heptabase风格）

## 📚 相关文档

- [页面设计文档](./PAGES_DESIGN.md) - 所有页面的详细设计规范
- [风格指南](./STYLE_GUIDES.md) - Logseq、Mobile Reader、YouMind风格指南
- [变更日志](./CHANGELOG.md) - UI/UX改进历史

---

## 📚 参考资源

- [Inter 字体](https://rsms.me/inter/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Lucide Icons](https://lucide.dev/)
