import { Block, buildBlockTree } from '@notemind/shared';
import { renderPageLinks, renderBlockRefs } from '@/utils/markdown';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface JournalTimelineSectionProps {
  date: string;
  journalId: string;
  title: string;
  blocks: Block[];
  isToday?: boolean;
}

function BlockItem({ block, level = 0 }: { block: { id: string; content: string; type: string; children?: any[] }; level?: number }) {
  let html = block.content;
  html = renderPageLinks(html);
  html = renderBlockRefs(html);
  html = html.replace(
    /#(\w+)/g,
    '<span class="text-primary hover:underline cursor-pointer">#$1</span>'
  );

  return (
    <div className="flex gap-3 py-1 group" style={{ paddingLeft: level * 20 }}>
      <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-[#29382e] mt-1.5 flex-shrink-0" />
      <div
        className="text-slate-700 dark:text-slate-300 text-[15px] leading-relaxed flex-1 min-w-0 [&_.page-link]:px-1 [&_.page-link]:py-0.5 [&_.page-link]:rounded [&_.page-link]:bg-primary/20 [&_.page-link]:text-primary [&_.page-link]:font-semibold [&_.page-link]:border [&_.page-link]:border-primary/30 [&_.page-link]:hover:bg-primary/30"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

function TreeBlocks({ nodes, level = 0 }: { nodes: any[]; level?: number }) {
  return (
    <>
      {nodes.map((n) => (
        <div key={n.id}>
          <BlockItem block={n} level={level} />
          {n.children?.length ? (
            <div className="pl-0">
              <TreeBlocks nodes={n.children} level={level + 1} />
            </div>
          ) : null}
        </div>
      ))}
    </>
  );
}

export default function JournalTimelineSection({
  date,
  journalId: _journalId,
  title: _title,
  blocks,
  isToday,
}: JournalTimelineSectionProps) {
  const tree = buildBlockTree(blocks);
  const fmt = (d: string) => {
    const x = new Date(d);
    return x.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <section
      id={`journal-${date}`}
      className={cn(
        'border-b border-slate-200/60 dark:border-[#29382e]/60',
        isToday && 'bg-primary/5 dark:bg-primary/10'
      )}
    >
      <div className="sticky top-0 z-10 bg-white/95 dark:bg-[#0a0c0a]/95 backdrop-blur-sm py-3 flex items-center justify-between gap-4">
        <Link
          to={`/journal/daily/${date}`}
          className="font-semibold text-slate-900 dark:text-white hover:text-primary transition-colors"
        >
          {fmt(date)}
        </Link>
        {isToday && (
          <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/15 dark:bg-primary/20 px-2 py-0.5 rounded">
            Today
          </span>
        )}
      </div>
      <div className="pb-6 pl-1">
        {tree.length === 0 ? (
          <p className="text-slate-400 dark:text-slate-500 text-sm py-4">
            No entries yet.{' '}
            <Link to={`/journal/daily/${date}`} className="text-primary hover:underline">
              Add entry
            </Link>
          </p>
        ) : (
          <TreeBlocks nodes={tree} />
        )}
      </div>
    </section>
  );
}
