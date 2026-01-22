# Journals vs Notes 系统说明

## 📋 系统关系

### Journals (`/journals`)
**定位**：日期为基础的日记系统（类似Logseq的Daily Notes）

**特点**：
- ✅ 按日期自动创建（Daily Journal）
- ✅ 主要用于日常记录、回顾、思考
- ✅ 可以关联Sources和Highlights（从Library/Daily Review导入）
- ✅ 日期导航（侧边栏显示最近30天）
- ✅ 自动创建：访问日期时自动创建Journal

**使用场景**：
- 每日日记记录
- 从Library导出文章到Journal
- 从Daily Review添加高亮到Journal
- 项目日志（Project Journal）

**数据模型**：
```typescript
Journal extends Page {
  journalDate: string;      // YYYY-MM-DD（必需）
  journalType: 'daily' | 'weekly' | 'project' | 'custom';
  linkedSourceIds?: string[];
  linkedHighlightIds?: string[];
}
```

### Notes (`/notes`) - 原 `/logseq`
**定位**：通用的笔记页面系统（知识库编辑器）

**特点**：
- ✅ 可以创建任意页面（不限于日期）
- ✅ 支持双向链接 `[[]]`
- ✅ 支持块引用 `(())`
- ✅ 支持查询功能（待实现）
- ✅ 页面列表管理
- ✅ 知识图谱视图

**使用场景**：
- 知识库管理
- 项目文档
- 概念笔记
- 维基百科式的内容组织

**数据模型**：
```typescript
Page {
  id: string;
  title: string;
  slug: string;
  // 没有journalDate = 普通Page（Notes）
}
```

## 🔗 两者的关系

### 相同点
1. **共享编辑器**：都使用 `LogseqContent` 组件
2. **共享数据结构**：都是 `Page + Blocks`
3. **共享功能**：双向链接、块引用、块编辑

### 不同点
1. **创建方式**：
   - Journals：按日期自动创建
   - Notes：手动创建任意页面

2. **组织方式**：
   - Journals：按日期组织（时间线）
   - Notes：按主题/项目组织（知识库）

3. **关联功能**：
   - Journals：可以关联Sources/Highlights
   - Notes：主要通过双向链接关联

4. **使用场景**：
   - Journals：日常记录、回顾
   - Notes：知识管理、文档

## 📊 数据流转

```
Library/Reader
  ↓ (导出)
Journals (日期记录)
  ↓ (引用)
Notes (知识库)
  ↓ (链接)
Graph View (知识图谱)
```

## 🎯 使用建议

- **用Journals**：记录日常、回顾高亮、项目日志
- **用Notes**：整理知识、创建文档、构建知识库

## 🔄 路由变更

- `/logseq` → `/notes`（已更新）
- `/logseq/split` → `/notes/split`（已更新）

---

**更新日期**：2024-01-22
