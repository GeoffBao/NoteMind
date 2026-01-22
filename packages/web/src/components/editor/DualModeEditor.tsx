import { useState, useEffect } from 'react';
import BlockEditor from './BlockEditor';
import MarkdownEditor from './MarkdownEditor';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Code } from 'lucide-react';

interface DualModeEditorProps {
  content: string;
  onChange: (content: string) => void;
  mode?: 'block' | 'markdown';
  onModeChange?: (mode: 'block' | 'markdown') => void;
}

// 简单的HTML到Markdown转换（基础实现）
function htmlToMarkdown(html: string): string {
  // 这是一个简化的转换，实际应该使用专门的库如 turndown
  return html
    .replace(/<h1>(.*?)<\/h1>/gi, '# $1\n\n')
    .replace(/<h2>(.*?)<\/h2>/gi, '## $1\n\n')
    .replace(/<h3>(.*?)<\/h3>/gi, '### $1\n\n')
    .replace(/<p>(.*?)<\/p>/gi, '$1\n\n')
    .replace(/<strong>(.*?)<\/strong>/gi, '**$1**')
    .replace(/<em>(.*?)<\/em>/gi, '*$1*')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .trim();
}

// 简单的Markdown到HTML转换（基础实现）
function markdownToHtml(md: string): string {
  // 这是一个简化的转换，实际应该使用专门的库如 marked
  return md
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(.+)$/gm, '<p>$1</p>');
}

export default function DualModeEditor({
  content,
  onChange,
  mode: controlledMode,
  onModeChange,
}: DualModeEditorProps) {
  const [internalMode, setInternalMode] = useState<'block' | 'markdown'>(
    controlledMode || 'block'
  );
  const [markdownContent, setMarkdownContent] = useState('');
  const [htmlContent, setHtmlContent] = useState(content);

  const isControlled = controlledMode !== undefined;
  const currentMode = isControlled ? controlledMode : internalMode;

  // 初始化内容
  useEffect(() => {
    if (currentMode === 'block') {
      setHtmlContent(content || '');
    } else {
      setMarkdownContent(content || '');
    }
  }, []);

  const handleModeChange = (newMode: 'block' | 'markdown') => {
    if (currentMode === 'block' && newMode === 'markdown') {
      // 从HTML转换到Markdown
      const md = htmlToMarkdown(htmlContent);
      setMarkdownContent(md);
      onChange(md);
    } else if (currentMode === 'markdown' && newMode === 'block') {
      // 从Markdown转换到HTML
      const html = markdownToHtml(markdownContent);
      setHtmlContent(html);
      onChange(html);
    }

    if (!isControlled) {
      setInternalMode(newMode);
    }
    onModeChange?.(newMode);
  };

  const handleBlockChange = (html: string) => {
    setHtmlContent(html);
    onChange(html);
  };

  const handleMarkdownChange = (md: string) => {
    setMarkdownContent(md);
    onChange(md);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Tabs value={currentMode} onValueChange={(v) => handleModeChange(v as 'block' | 'markdown')}>
          <TabsList>
            <TabsTrigger value="block" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              块编辑
            </TabsTrigger>
            <TabsTrigger value="markdown" className="flex items-center gap-2">
              <Code className="h-4 w-4" />
              Markdown
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="min-h-[400px]">
        {currentMode === 'block' ? (
          <BlockEditor
            content={htmlContent}
            onChange={handleBlockChange}
            placeholder="开始输入...支持块编辑模式"
          />
        ) : (
          <MarkdownEditor
            content={markdownContent}
            onChange={handleMarkdownChange}
            placeholder="开始输入 Markdown..."
          />
        )}
      </div>
    </div>
  );
}
