import { BlockTree } from '@notemind/shared';
import { useState } from 'react';
import { Plus, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { renderPageLinks, renderBlockRefs } from '@/utils/markdown';

interface LogseqBlockProps {
  block: BlockTree;
  level: number;
  pageId: string;
  onCreateBlock: (pageId: string, parentId?: string | null) => void;
  onUpdateBlock: (blockId: string, updates: Partial<BlockTree>) => void;
  onDeleteBlock: (blockId: string) => void;
}

export default function LogseqBlock({
  block,
  level,
  pageId,
  onCreateBlock,
  onUpdateBlock,
  onDeleteBlock,
}: LogseqBlockProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(block.content);

  const indent = level * 24; // 每级缩进24px

  const handleSave = () => {
    onUpdateBlock(block.id, { content: editContent });
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    }
    if (e.key === 'Escape') {
      setIsEditing(false);
      setEditContent(block.content);
    }
  };

  // 渲染内容（支持Markdown链接和标签）
  const renderContent = (content: string) => {
    let html = content;
    html = renderPageLinks(html);
    html = renderBlockRefs(html);
    // 渲染标签 #tag
    html = html.replace(
      /#(\w+)/g,
      '<span class="text-primary hover:underline cursor-pointer">#$1</span>'
    );
    return html;
  };

  // 检查是否是待办事项
  const isTodo = block.content.trim().startsWith('☑') || block.content.trim().startsWith('☐');
  const isChecked = block.content.trim().startsWith('☑');
  const todoContent = isTodo ? block.content.replace(/^[☑☐]\s*/, '') : block.content;

  return (
    <div className="group relative flex gap-3">
      {/* 块子弹点和缩进引导线 - stitchUIUX设计 */}
      <div className="w-5 flex flex-col items-center pt-1 relative">
        <div
          className={cn(
            'w-1.5 h-1.5 rounded-full bullet-dot transition-colors',
            'bg-slate-300 dark:bg-[#29382e]',
            'group-hover:bg-primary'
          )}
        />
        {/* 缩进引导线 */}
        {level > 0 && (
          <div
            className="absolute left-[7px] top-6 bottom-[-8px] w-px bg-[#29382e]"
            style={{ display: block.children.length > 0 ? 'block' : 'none' }}
          />
        )}
      </div>

      {/* 块内容 */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className="w-full text-base text-slate-800 dark:text-slate-200 bg-transparent border-none outline-none resize-none font-normal leading-relaxed"
            style={{ fontFamily: 'Inter, sans-serif' }}
            autoFocus
            rows={Math.max(1, editContent.split('\n').length)}
          />
        ) : (
          <>
            {isTodo ? (
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={(e) => {
                    const newContent = e.target.checked
                      ? `☑ ${todoContent}`
                      : `☐ ${todoContent}`;
                    onUpdateBlock(block.id, { content: newContent });
                  }}
                  className="mt-1 h-4 w-4 rounded border-slate-300 dark:border-[#29382e] bg-transparent text-primary focus:ring-0 focus:ring-offset-0 transition-colors"
                />
                <span
                  className={cn(
                    'text-base leading-relaxed',
                    isChecked && 'text-slate-400 dark:text-slate-500 line-through'
                  )}
                  style={{ fontFamily: 'Inter, sans-serif' }}
                  onClick={() => setIsEditing(true)}
                  dangerouslySetInnerHTML={{ __html: renderContent(todoContent) }}
                />
              </label>
            ) : (
              <p
                className="text-slate-800 dark:text-slate-200 text-base leading-relaxed cursor-text"
                style={{ fontFamily: 'Inter, sans-serif' }}
                onClick={() => setIsEditing(true)}
                dangerouslySetInnerHTML={{ __html: renderContent(block.content) }}
              />
            )}
          </>
        )}

        {/* 子块 */}
        {block.children.length > 0 && (
          <div className="mt-4 space-y-4 ml-6">
            {block.children.map((child) => (
              <LogseqBlock
                key={child.id}
                block={child}
                level={level + 1}
                pageId={pageId}
                onCreateBlock={onCreateBlock}
                onUpdateBlock={onUpdateBlock}
                onDeleteBlock={onDeleteBlock}
              />
            ))}
          </div>
        )}
      </div>

      {/* 操作按钮 */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
          onClick={() => onCreateBlock(pageId, block.id)}
          aria-label="添加子块"
        >
          <Plus className="h-3 w-3" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
            >
              <MoreHorizontal className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-white dark:bg-[#111813] border-slate-200 dark:border-[#29382e]">
            <DropdownMenuItem
              onClick={() => setIsEditing(true)}
              className="text-slate-700 dark:text-slate-300"
            >
              编辑
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDeleteBlock(block.id)}
              className="text-destructive"
            >
              删除
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
