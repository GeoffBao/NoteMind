import CodeMirror from '@uiw/react-codemirror';
import { markdown } from '@codemirror/lang-markdown';
import { oneDark } from '@codemirror/theme-one-dark';
import { useCallback, useEffect, useState } from 'react';

interface MarkdownEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
  darkMode?: boolean;
}

export default function MarkdownEditor({
  content,
  onChange,
  placeholder = '开始输入 Markdown...',
  darkMode = false,
}: MarkdownEditorProps) {
  const [internalContent, setInternalContent] = useState(content);

  useEffect(() => {
    setInternalContent(content);
  }, [content]);

  const handleChange = useCallback(
    (value: string) => {
      setInternalContent(value);
      onChange(value);
    },
    [onChange]
  );

  return (
    <div className="border rounded-lg overflow-hidden">
      <CodeMirror
        value={internalContent}
        height="400px"
        extensions={[markdown()]}
        theme={darkMode ? oneDark : undefined}
        onChange={handleChange}
        placeholder={placeholder}
        basicSetup={{
          lineNumbers: true,
          foldGutter: true,
          dropCursor: false,
          allowMultipleSelections: true,
        }}
      />
    </div>
  );
}
