import { Page } from '@notemind/shared';
import { FileText, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PageListProps {
  pages: Page[];
  selectedPageId?: string;
  onSelectPage: (pageId: string) => void;
  onCreatePage: () => void;
}

export default function PageList({
  pages,
  selectedPageId,
  onSelectPage,
  onCreatePage,
}: PageListProps) {
  return (
    <div className="w-64 border-r bg-muted/30 p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-lg">页面</h2>
        <Button variant="ghost" size="icon" onClick={onCreatePage}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-1">
        {pages.map((page) => (
          <button
            key={page.id}
            onClick={() => onSelectPage(page.id)}
            className={cn(
              'w-full flex items-center gap-2 px-3 py-2 rounded-md text-left hover:bg-accent transition-colors',
              selectedPageId === page.id && 'bg-accent font-medium'
            )}
          >
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span className="truncate">{page.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
