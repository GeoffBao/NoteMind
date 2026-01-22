import { Page, Link } from '@notemind/shared';
import { Button } from '@/components/ui/button';

interface LogseqReferencesProps {
  page: Page;
  links: Link[];
  onNavigate?: (pageId: string) => void;
}

export default function LogseqReferences({
  page,
  links,
  onNavigate,
}: LogseqReferencesProps) {
  // 模拟链接引用数据 - 根据stitchUIUX设计
  const references = [
    {
      id: 'ref-1',
      title: 'Project Alpha',
      date: 'Oct 20, 2023',
      excerpt: '...initial brainstorm for the landing page. Mentioned needing a placeholder by [[October 24th, 2023]] for the investor demo.',
    },
    {
      id: 'ref-2',
      title: 'Weekly Goals',
      date: 'Oct 23, 2023',
      excerpt: 'Goal 2: Sync with team on [[October 24th, 2023]] to finalize architecture docs.',
    },
  ];

  return (
    <aside className="w-80 flex-shrink-0 border-l border-slate-200 dark:border-[#29382e] bg-slate-50 dark:bg-[#111813] flex flex-col h-full">
      {/* 头部 - stitchUIUX设计 */}
      <header className="h-14 flex items-center justify-between px-4 border-b border-slate-200 dark:border-[#29382e] bg-white dark:bg-[#111813]">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-[#9db8a6]">
          Linked References
        </h3>
        <Button
          variant="ghost"
          size="icon"
          className="text-slate-400 cursor-pointer hover:text-white"
        >
          <span className="material-symbols-outlined text-xl">close_fullscreen</span>
        </Button>
      </header>

      {/* 引用列表 - stitchUIUX设计 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {references.map((ref) => (
          <div key={ref.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-primary">link</span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {ref.title}
                </span>
              </div>
              <span className="text-[10px] text-slate-400">{ref.date}</span>
            </div>
            <div className="p-3 bg-white dark:bg-[#0a0c0a]/50 rounded-lg border border-slate-200 dark:border-[#29382e] shadow-sm">
              <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 italic">
                {ref.excerpt.split('[[').map((part, i) => {
                  if (i === 0) return part;
                  const [link, rest] = part.split(']]');
                  return (
                    <span key={i}>
                      <span className="text-primary/80">[[{link}]]</span>
                      {rest}
                    </span>
                  );
                })}
              </p>
            </div>
          </div>
        ))}

        {/* 页面属性 - stitchUIUX设计 */}
        <div className="pt-4 border-t border-slate-200 dark:border-[#29382e]">
          <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3">
            Page Properties
          </h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Author:</span>
              <span className="text-slate-700 dark:text-slate-300">Alex Rivers</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Status:</span>
              <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold">
                In Progress
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Type:</span>
              <span className="text-slate-700 dark:text-slate-300">Daily Log</span>
            </div>
          </div>
        </div>
      </div>

      {/* 图谱预览 - stitchUIUX设计 */}
      <div className="p-4 border-t border-slate-200 dark:border-[#29382e]">
        <div className="relative w-full h-32 rounded-lg bg-white dark:bg-[#0a0c0a] overflow-hidden border border-slate-200 dark:border-[#29382e] group cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent" />
          {/* 模拟图谱节点 */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(25,230,94,0.5)]" />
          <div className="absolute top-1/4 left-1/3 w-1.5 h-1.5 rounded-full bg-slate-400" />
          <div className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-slate-400" />
          <svg className="absolute inset-0 w-full h-full stroke-slate-200 dark:stroke-slate-800" strokeWidth="0.5">
            <line x1="50%" x2="33%" y1="50%" y2="25%" />
            <line x1="50%" x2="75%" y1="50%" y2="66%" />
          </svg>
          <div className="absolute bottom-2 right-2 text-[8px] font-bold text-slate-400 uppercase">
            Context Map
          </div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-[#0a0c0a]/40 backdrop-blur-sm transition-opacity">
            <span className="text-[10px] font-bold text-white uppercase tracking-tighter">
              Expand Graph
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
