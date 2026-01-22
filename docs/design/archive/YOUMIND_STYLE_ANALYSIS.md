# YouMind 设计风格分析

> 基于实际网站访问和截图分析

## 🎨 核心设计特点

### 1. 色彩系统
- **背景色**：纯白 `#FFFFFF`，非常干净
- **文字色**：深灰 `#1F2937` 或 `#111827`（主要文字）
- **次要文字**：中灰 `#6B7280` 或 `#9CA3AF`
- **主色调**：极简，几乎没有彩色，主要靠灰色层次
- **强调色**：按钮使用深灰 `#1F2937` 或 `#111827`（白色文字）

### 2. 间距系统
- **卡片间距**：`16px` (gap-4)
- **内边距**：卡片内部 `16px` (p-4)
- **外边距**：区域之间 `24px-32px` (mb-6, mb-8)
- **圆角**：统一使用 `12px` (rounded-xl)

### 3. 阴影系统
- **卡片阴影**：非常轻微，`shadow-sm` 或 `0 1px 3px rgba(0,0,0,0.1)`
- **Hover阴影**：稍微增强，`shadow-md` 或 `0 4px 6px rgba(0,0,0,0.1)`
- **按钮阴影**：几乎无阴影，扁平化设计

### 4. 动画和过渡
- **过渡时间**：`200ms` 或 `300ms`
- **缓动函数**：`ease-out` 或 `cubic-bezier(0.4, 0, 0.2, 1)`
- **Hover效果**：
  - 卡片：轻微上浮 + 阴影增强
  - 按钮：背景色变化（非常轻微）
  - 链接：颜色变化（无下划线）

### 5. 字体系统
- **主字体**：系统字体栈（Inter, -apple-system, sans-serif）
- **标题**：`font-semibold` 或 `font-bold`
- **字号**：
  - 大标题：`24px-32px` (text-2xl, text-3xl)
  - 卡片标题：`16px` (text-base)
  - 正文：`14px` (text-sm)
  - 辅助文字：`12px` (text-xs)

### 6. 按钮设计
- **主按钮**：
  - 背景：深灰 `#1F2937` 或 `#111827`
  - 文字：白色
  - 圆角：`8px` (rounded-lg)
  - 内边距：`12px 16px` (px-4 py-3)
  - 无阴影或极轻微阴影
- **次要按钮**：
  - 背景：白色
  - 边框：`1px solid #E5E7EB`
  - 文字：深灰
  - Hover：背景变为 `#F9FAFB`

### 7. 卡片设计
- **背景**：纯白 `#FFFFFF`
- **边框**：极细，`1px solid #E5E7EB` 或 `#F3F4F6`
- **圆角**：`12px` (rounded-xl)
- **内边距**：`16px` (p-4)
- **Hover效果**：
  - 轻微上浮（transform: translateY(-2px)）
  - 阴影增强
  - 过渡时间：`200ms`

### 8. 图标设计
- **大小**：`16px-20px` (h-4 w-4, h-5 w-5)
- **颜色**：与文字颜色一致（深灰或中灰）
- **样式**：线条图标（outline style）

### 9. 输入框设计
- **背景**：白色
- **边框**：`1px solid #E5E7EB`
- **圆角**：`8px` (rounded-lg)
- **内边距**：`10px 12px` (px-3 py-2.5)
- **Focus**：边框颜色变为深灰，无outline

### 10. 布局特点
- **最大宽度**：内容区域不设最大宽度，或使用 `max-w-7xl`
- **左右边距**：`32px` (px-8)
- **上下边距**：`24px-32px` (py-6, py-8)
- **网格间距**：`16px` (gap-4)

## 🎯 关键交互细节

### 1. 卡片交互
- **点击区域**：整个卡片可点击
- **Hover反馈**：立即响应，无延迟
- **选中状态**：背景色变化（极轻微）

### 2. 按钮交互
- **点击反馈**：轻微缩放（scale: 0.98）
- **禁用状态**：透明度降低到 `0.5`

### 3. 滚动交互
- **滚动条**：隐藏或极细
- **滚动行为**：平滑滚动 `scroll-behavior: smooth`

### 4. 加载状态
- **骨架屏**：使用灰色占位，圆角与最终内容一致
- **加载动画**：极简，无旋转或闪烁

## 📐 具体组件设计

### Board卡片
```
- 圆角：12px
- 内边距：16px
- 边框：1px solid #E5E7EB
- 阴影：hover时 shadow-md
- 缩略图区域：高度 120px-150px
- 标题：16px, font-semibold
- 时间戳：12px, 灰色
```

### 按钮
```
主按钮：
- 背景：#1F2937
- 文字：白色
- 圆角：8px
- 内边距：12px 16px
- 字体：14px, font-medium

次要按钮：
- 背景：白色
- 边框：1px solid #E5E7EB
- 文字：#1F2937
- 圆角：8px
```

### 输入框
```
- 背景：白色
- 边框：1px solid #E5E7EB
- 圆角：8px
- 内边距：10px 12px
- Focus：边框 #1F2937
```

## 🚀 实现建议

1. **使用Tailwind的默认值**，但调整：
   - `rounded-xl` (12px)
   - `shadow-sm` 和 `shadow-md`
   - `transition-all duration-200`

2. **自定义CSS变量**：
   ```css
   --youmind-bg: #FFFFFF;
   --youmind-text: #1F2937;
   --youmind-text-secondary: #6B7280;
   --youmind-border: #E5E7EB;
   --youmind-button-bg: #1F2937;
   ```

3. **动画关键帧**：
   ```css
   @keyframes cardHover {
     0% { transform: translateY(0); }
     100% { transform: translateY(-2px); }
   }
   ```

4. **滚动条隐藏**：
   ```css
   .scrollbar-hide {
     -ms-overflow-style: none;
     scrollbar-width: none;
   }
   .scrollbar-hide::-webkit-scrollbar {
     display: none;
   }
   ```
