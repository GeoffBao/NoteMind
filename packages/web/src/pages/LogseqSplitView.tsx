import { useState, useEffect } from 'react';
import { Page, Block, createBlock } from '@notemind/shared';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function LogseqSplitView() {
  const [page, setPage] = useState<Page | null>(null);
  const [blocks, setBlocks] = useState<Block[]>([]);

  useEffect(() => {
    const todayPage: Page = {
      id: 'page-deep-work',
      title: 'Strategies for Deep Work in 2024',
      slug: 'deep-work',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setPage(todayPage);

    const todayBlocks: Block[] = [
      {
        ...createBlock(
          '"The ability to perform deep work is becoming increasingly rare at exactly the same time it is becoming increasingly valuable in our economy."',
          'quote',
          null,
          todayPage.id
        ),
        id: 'block-1',
        createdAt: new Date(),
        updatedAt: new Date(),
        order: 0,
      },
      {
        ...createBlock('Immediate Actions', 'heading', null, todayPage.id),
        id: 'block-2',
        createdAt: new Date(),
        updatedAt: new Date(),
        order: 1,
      },
      {
        ...createBlock('Complete literature review on attention residue', 'paragraph', null, todayPage.id),
        id: 'block-3',
        createdAt: new Date(),
        updatedAt: new Date(),
        order: 2,
        content: '☑ Complete literature review on attention residue',
      },
      {
        ...createBlock('Define metrics for daily focus hours', 'paragraph', null, todayPage.id),
        id: 'block-4',
        createdAt: new Date(),
        updatedAt: new Date(),
        order: 3,
        content: '☐ Define metrics for daily focus hours',
      },
      {
        ...createBlock('Audit current digital distractions', 'paragraph', null, todayPage.id),
        id: 'block-5',
        createdAt: new Date(),
        updatedAt: new Date(),
        order: 4,
        content: '☐ Audit current digital distractions',
      },
    ];

    setBlocks(todayBlocks);
  }, []);

  if (!page) return null;

  return (
    <div className="h-screen flex flex-col bg-[#f6f8f6] dark:bg-[#112116] overflow-hidden">
      {/* 顶部导航栏 - stitchUIUX设计 */}
      <header className="flex items-center justify-between border-b border-white/10 bg-[#f6f8f6] dark:bg-[#112116]/80 backdrop-blur-md px-6 py-2 z-50">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="size-8 bg-primary rounded flex items-center justify-center">
              <span className="material-symbols-outlined text-background-dark text-xl font-bold">account_tree</span>
            </div>
            <h2 className="text-lg font-bold tracking-tight">NoteMind</h2>
          </div>
          {/* 面包屑 */}
          <nav className="flex items-center gap-2 text-sm ml-4">
            <a className="text-slate-500 hover:text-primary transition-colors" href="#">
              Workspace
            </a>
            <span className="text-slate-600">/</span>
            <a className="text-slate-500 hover:text-primary transition-colors" href="#">
              Research
            </a>
            <span className="text-slate-600">/</span>
            <span className="font-medium">Deep Work</span>
          </nav>
        </div>
        <div className="flex items-center gap-4 flex-1 justify-center max-w-xl px-8">
          <div className="relative w-full">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">
              search
            </span>
            <Input
              className="w-full bg-white/5 border border-white/10 rounded-lg py-1.5 pl-10 pr-4 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none"
              placeholder="Search knowledge base..."
            />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="p-2 hover:bg-white/5 rounded-lg text-slate-400">
            <span className="material-symbols-outlined">notifications</span>
          </Button>
          <Button variant="ghost" size="icon" className="p-2 hover:bg-white/5 rounded-lg text-slate-400">
            <span className="material-symbols-outlined">help</span>
          </Button>
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-emerald-400 p-0.5">
            <div className="h-full w-full rounded-full bg-slate-300" />
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* 最小化侧边栏 - stitchUIUX设计 */}
        <aside className="w-16 border-r border-white/10 flex flex-col items-center py-6 gap-6 bg-[#f6f8f6] dark:bg-[#112116]/40">
          <Button variant="ghost" size="icon" className="p-2 bg-primary/20 text-primary rounded-lg">
            <span className="material-symbols-outlined">folder</span>
          </Button>
          <Button variant="ghost" size="icon" className="p-2 text-slate-500 hover:text-primary hover:bg-white/5 rounded-lg">
            <span className="material-symbols-outlined">star</span>
          </Button>
          <Button variant="ghost" size="icon" className="p-2 text-slate-500 hover:text-primary hover:bg-white/5 rounded-lg">
            <span className="material-symbols-outlined">hub</span>
          </Button>
          <div className="mt-auto flex flex-col gap-6">
            <Button variant="ghost" size="icon" className="p-2 text-slate-500 hover:text-primary hover:bg-white/5 rounded-lg">
              <span className="material-symbols-outlined">settings</span>
            </Button>
          </div>
        </aside>

        {/* 主内容区 - 分屏视图 */}
        <main className="flex flex-1 divide-x divide-white/10">
          {/* 左侧：编辑器 */}
          <section className="flex-1 flex flex-col bg-[#f6f8f6] dark:bg-[#0c160f]">
            {/* 编辑器工具栏 */}
            <div className="flex items-center justify-between px-6 py-2 border-b border-white/5">
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="p-1.5 hover:bg-white/5 rounded text-slate-400">
                  <span className="material-symbols-outlined text-lg">format_bold</span>
                </Button>
                <Button variant="ghost" size="icon" className="p-1.5 hover:bg-white/5 rounded text-slate-400">
                  <span className="material-symbols-outlined text-lg">format_italic</span>
                </Button>
                <Button variant="ghost" size="icon" className="p-1.5 hover:bg-white/5 rounded text-slate-400">
                  <span className="material-symbols-outlined text-lg">link</span>
                </Button>
                <Button variant="ghost" size="icon" className="p-1.5 hover:bg-white/5 rounded text-slate-400">
                  <span className="material-symbols-outlined text-lg">image</span>
                </Button>
                <div className="w-px h-6 bg-white/10 mx-1" />
                <Button variant="ghost" size="icon" className="p-1.5 hover:bg-white/5 rounded text-slate-400">
                  <span className="material-symbols-outlined text-lg">list</span>
                </Button>
                <Button variant="ghost" size="icon" className="p-1.5 hover:bg-white/5 rounded text-slate-400">
                  <span className="material-symbols-outlined text-lg">format_list_numbered</span>
                </Button>
              </div>
              <Button className="flex items-center gap-2 bg-primary px-3 py-1.5 rounded-lg text-background-dark text-xs font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined text-sm">auto_awesome</span>
                AI SUMMARY
              </Button>
            </div>

            {/* 编辑器内容 */}
            <div className="flex-1 overflow-y-auto p-12 max-w-3xl mx-auto w-full">
              <h1 className="text-4xl font-bold mb-8 text-white">{page.title}</h1>
              <div className="space-y-6 text-slate-300 leading-relaxed">
                <p className="text-lg italic text-slate-400 border-l-4 border-primary/40 pl-4 py-1">
                  "The ability to perform deep work is becoming increasingly rare at exactly the same time it is becoming increasingly valuable in our economy."
                </p>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-white mt-8 mb-4">Immediate Actions</h3>
                  {blocks
                    .filter((b) => b.content.startsWith('☑') || b.content.startsWith('☐'))
                    .map((block) => {
                      const isChecked = block.content.startsWith('☑');
                      const text = block.content.replace(/^[☑☐]\s*/, '');
                      return (
                        <div key={block.id} className="flex items-center gap-3 group">
                          <div
                            className={cn(
                              'w-5 h-5 rounded border-2 flex items-center justify-center',
                              isChecked
                                ? 'border-primary bg-primary/20'
                                : 'border-slate-600'
                            )}
                          >
                            {isChecked && (
                              <span className="material-symbols-outlined text-primary text-sm font-bold">
                                check
                              </span>
                            )}
                          </div>
                          <span
                            className={cn(
                              isChecked && 'line-through text-slate-500'
                            )}
                          >
                            {text}
                          </span>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          </section>

          {/* 右侧：本地图谱视图 - stitchUIUX设计 */}
          <section className="w-[450px] flex flex-col bg-[#f6f8f6] dark:bg-[#112116]/60 relative">
            <div className="absolute top-4 left-4 z-10">
              <div className="bg-[#112116]/80 backdrop-blur-sm border border-white/10 rounded-lg px-3 py-1.5 flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">
                  Local Graph
                </span>
                <div className="w-px h-3 bg-white/10" />
                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                  <span className="material-symbols-outlined text-sm">filter_list</span>
                </Button>
                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                  <span className="material-symbols-outlined text-sm">settings</span>
                </Button>
              </div>
            </div>

            {/* 图谱画布 */}
            <div className="flex-1 overflow-hidden relative flex items-center justify-center p-12">
              <svg className="w-full h-full" viewBox="0 0 400 400">
                {/* 连接线 */}
                <line stroke="#19e65e" strokeOpacity="0.3" strokeWidth="1" x1="200" x2="100" y1="200" y2="100" />
                <line stroke="#19e65e" strokeOpacity="0.3" strokeWidth="1" x1="200" x2="300" y1="200" y2="120" />
                <line stroke="#19e65e" strokeOpacity="0.3" strokeWidth="1" x1="200" x2="320" y1="200" y2="280" />
                <line stroke="#19e65e" strokeOpacity="0.3" strokeWidth="1" x1="200" x2="80" y1="200" y2="300" />
                
                {/* 中心节点 */}
                <circle
                  className="graph-node cursor-pointer transition-all hover:filter hover:drop-shadow-[0_0_8px_#19e65e]"
                  cx="200"
                  cy="200"
                  fill="#19e65e"
                  r="10"
                />
                <text className="text-[10px] font-bold" fill="white" textAnchor="middle" x="200" y="225">
                  Deep Work
                </text>
                
                {/* 周边节点 */}
                <g className="graph-node cursor-pointer">
                  <circle cx="100" cy="100" fill="#4ade80" fillOpacity="0.6" r="6" />
                  <text className="text-[10px]" fill="#94a3b8" textAnchor="middle" x="100" y="85">
                    Attention Residue
                  </text>
                </g>
                <g className="graph-node cursor-pointer">
                  <circle cx="300" cy="120" fill="#4ade80" fillOpacity="0.6" r="6" />
                  <text className="text-[10px]" fill="#94a3b8" textAnchor="middle" x="300" y="105">
                    Cal Newport
                  </text>
                </g>
                <g className="graph-node cursor-pointer">
                  <circle cx="320" cy="280" fill="#4ade80" fillOpacity="0.6" r="6" />
                  <text className="text-[10px]" fill="#94a3b8" textAnchor="middle" x="320" y="300">
                    Flow State
                  </text>
                </g>
                <g className="graph-node cursor-pointer">
                  <circle cx="80" cy="300" fill="#4ade80" fillOpacity="0.6" r="6" />
                  <text className="text-[10px]" fill="#94a3b8" textAnchor="middle" x="80" y="320">
                    Cognitive Load
                  </text>
                </g>
              </svg>
            </div>

            {/* 底部统计 */}
            <div className="px-6 py-4 border-t border-white/5 bg-black/20">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">
                Linked References
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">#Productivity</span>
                  <span className="text-slate-600">12 notes</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">#CognitiveScience</span>
                  <span className="text-slate-600">5 notes</span>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
