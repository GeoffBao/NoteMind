import { useState } from 'react';
import DualModeEditor from '@/components/editor/DualModeEditor';

export default function Editor() {
  const [content, setContent] = useState('');
  const [mode, setMode] = useState<'block' | 'markdown'>('block');

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">编辑器</h1>
        <p className="text-muted-foreground">
          支持块编辑和 Markdown 双模式切换
        </p>
      </div>

      <DualModeEditor
        content={content}
        onChange={setContent}
        mode={mode}
        onModeChange={setMode}
      />

      <div className="mt-8 p-4 bg-muted rounded-lg">
        <h3 className="font-semibold mb-2">当前内容预览</h3>
        <pre className="text-sm overflow-auto max-h-40">
          {content || '(空)'}
        </pre>
      </div>
    </div>
  );
}
