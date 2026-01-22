# Mobile Reader设计实现

## ✅ 已完成的设计更新

根据Mobile Reader设计稿，已更新Library和Daily Review页面，应用了新的设计系统。

## 🎨 设计系统

### 颜色系统

#### 主品牌色
- **Primary**: `#ec7f13` (橙色) - HSL: 25 88% 50%
- **Primary Foreground**: 白色文字

#### 背景色
- **Background Light**: `#f8f7f6` - 浅色背景
- **Background Dark**: `#181411` - 深色背景
- **Secondary Dark**: `#393028` - 次要深色
- **Accent Dark**: `#b9ab9d` - 强调色（用于辅助文字）

### 字体系统

- **主字体**: Newsreader (serif字体)
- **辅助字体**: Inter (sans-serif)
- **图标**: Material Symbols Outlined

### 间距系统

- **卡片内边距**: `p-4`, `p-6`, `p-8`, `p-12`
- **内容区域**: `px-12 py-16` (阅读区域)
- **标题间距**: `mb-4`, `mb-8`, `mb-10`
- **元素间距**: `gap-2`, `gap-3`, `gap-4`, `gap-6`

### 字体大小

- **大标题**: `text-4xl` (36px) - 文章标题
- **中标题**: `text-2xl` (24px) - 章节标题
- **正文**: `text-lg` (18px) - 阅读内容
- **小标题**: `text-sm` (14px) - 卡片标题
- **辅助文字**: `text-xs` (12px) - 元数据

## 📐 布局特点

### Library页面

#### 左侧边栏 (w-64)
- Logo和标题区域
- 导航菜单（Recent, Voice Notes, Reading List, Highlights, Tags）
- 底部：New Capture按钮 + 用户信息

#### 中间内容列表 (w-80)
- 筛选标签（All, Voice, Books）
- 内容卡片列表
- 选中卡片：左侧橙色边框（border-l-4）

#### 右侧阅读区域 (flex-1)
- 面包屑导航
- 文章标题（text-4xl）
- 元数据（Source, Date）
- 阅读内容（text-lg, leading-relaxed）
- 高亮区域（左侧橙色边框，背景primary/10）
- 底部操作按钮

### Daily Review页面

#### 左侧边栏 (w-64)
- Logo和同步状态
- 导航菜单
- 性能统计（Total Highlights, Current Streak）
- 底部：New Capture按钮 + 用户信息

#### 主内容区
- 进度标题和进度条
- 回顾卡片（网格布局：封面图 + 内容）
- 高亮文本（text-2xl md:text-3xl, italic）
- 三个操作按钮（Discard, Add to Journal, Keep in Rotation）
- 底部导航（Previous/Next + 进度点）

## 🎯 设计细节

### 卡片设计

- **圆角**: `rounded-xl` (12px)
- **阴影**: `shadow-sm`, `shadow-xl`
- **选中状态**: 左侧橙色边框 `border-l-4 border-primary`
- **Hover效果**: `hover:bg-white dark:hover:bg-secondary-dark/40`

### 按钮设计

- **主要按钮**: `bg-primary text-white rounded-full`
- **次要按钮**: `bg-secondary-dark text-white rounded-full`
- **阴影**: `shadow-lg shadow-primary/20`
- **Hover**: `hover:opacity-90`, `hover:scale-[1.02]`

### 高亮区域

- **背景**: `bg-primary/10`
- **边框**: `border-l-4 border-primary`
- **圆角**: `rounded-r-lg`
- **文字**: `text-xl italic`

### 图标使用

- **填充图标**: 使用 `fill-icon` 类（FILL=1）
- **常规图标**: 默认 Material Symbols
- **尺寸**: `text-sm`, `text-base`, `text-lg`, `text-xl`

## 📝 更新的文件

### CSS和配置
- `packages/web/src/index.css` - 更新颜色系统和字体
- `packages/web/tailwind.config.js` - 添加Mobile Reader颜色

### 页面组件
- `packages/web/src/pages/Library.tsx` - 完全重写，应用新设计
- `packages/web/src/pages/DailyReview.tsx` - 完全重写，应用新设计

## 🎨 设计对比

### 之前
- 主色：绿色 `#19e65e`
- 字体：Inter (sans-serif)
- 背景：浅灰绿 `#f6f8f6`

### 现在（Mobile Reader设计）
- ✅ 主色：橙色 `#ec7f13`
- ✅ 字体：Newsreader (serif)
- ✅ 背景：浅色 `#f8f7f6`
- ✅ 深色模式：`#181411` 背景，`#393028` 表面
- ✅ 强调色：`#b9ab9d` 用于辅助文字

## ✨ 关键特性

1. **Serif字体**: 使用Newsreader提升阅读体验
2. **橙色品牌色**: 温暖、友好的视觉感受
3. **大间距**: 舒适的阅读空间
4. **左侧边框高亮**: 清晰的选中状态
5. **圆角卡片**: 柔和的视觉边界
6. **阴影层次**: 增强空间感

## 🚀 使用方式

页面已自动应用新设计，访问：
- `/library` - Library视图
- `/daily-review` - Daily Review视图

## 📚 相关文档

- [后端API文档](../technical/BACKEND_API.md)
- [快速启动指南](../technical/QUICK_START_BACKEND.md)
