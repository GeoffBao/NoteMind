import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useEffect } from 'react';

interface BlockEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
}

export default function BlockEditor({
  content,
  onChange,
  placeholder = '开始输入...',
}: BlockEditorProps) {
  const editor = useEditor({
    extensions: [StarterKit],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          'prose prose-sm sm:prose-base lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[200px] px-4 py-2',
      },
    },
  });

  // 同步外部content变化
  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  if (!editor) {
    return (
      <div className="border rounded-lg p-4 min-h-[200px] flex items-center justify-center text-muted-foreground">
        加载编辑器...
      </div>
    );
  }

  return (
    <div className="border rounded-lg focus-within:ring-2 focus-within:ring-ring">
      <EditorContent editor={editor} />
    </div>
  );
}
