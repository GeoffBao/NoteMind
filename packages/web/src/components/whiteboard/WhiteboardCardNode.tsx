import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { WhiteboardCard } from '@/services/api';
import { BookOpen, Calendar, Lightbulb, PenLine } from 'lucide-react';
import { cn } from '@/lib/utils';

export type WhiteboardCardNodeData = WhiteboardCard;

function getCardMeta(card: WhiteboardCard) {
  if (card.type === 'source') {
    if (card.subType === 'journal') {
      return { label: 'Journal', icon: Calendar, className: 'bg-amber-500/15 text-amber-700 dark:text-amber-400' };
    }
    return { label: card.subType || 'Source', icon: BookOpen, className: 'bg-blue-500/15 text-blue-700 dark:text-blue-400' };
  }
  if (card.type === 'note') {
    const l = card.subType === 'atomic' ? 'Atomic' : card.subType === 'synthesis' ? 'Synthesis' : 'Note';
    return { label: l, icon: PenLine, className: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400' };
  }
  return { label: card.subType || 'Creation', icon: Lightbulb, className: 'bg-violet-500/15 text-violet-700 dark:text-violet-400' };
}

function WhiteboardCardNode({ data, selected }: NodeProps) {
  const card = data as WhiteboardCard;
  const meta = getCardMeta(card);
  const Icon = meta.icon;

  return (
    <div
      className={cn(
        'rounded-xl border bg-card text-card-foreground shadow-sm transition-all duration-200',
        'min-w-[260px] max-w-[280px] overflow-hidden',
        selected ? 'ring-2 ring-primary shadow-md' : 'hover:shadow-md border-border'
      )}
    >
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !border-2 !border-primary !bg-background" />
      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !border-2 !border-primary !bg-background" />

      {card.thumbnailUrl ? (
        <div className="h-24 w-full bg-muted overflow-hidden">
          <img src={card.thumbnailUrl} alt="" className="h-full w-full object-cover" />
        </div>
      ) : (
        <div className="h-16 w-full bg-muted/60 flex items-center justify-center">
          <Icon className="h-8 w-8 text-muted-foreground/50" />
        </div>
      )}

      <div className="p-3 space-y-1.5">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={cn('inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium', meta.className)}>
            <Icon className="h-3 w-3" />
            {meta.label}
          </span>
          {card.type === 'source' && card.subType === 'journal' && card.payload?.journalDate && (
            <span className="text-xs text-muted-foreground">{String(card.payload.journalDate)}</span>
          )}
        </div>
        <h3 className="font-semibold text-sm leading-tight line-clamp-2">{card.title}</h3>
        {card.excerpt && <p className="text-xs text-muted-foreground line-clamp-2">{card.excerpt}</p>}
      </div>
    </div>
  );
}

export default memo(WhiteboardCardNode);
