import { BlockReference } from '@notemind/shared';
import { useState } from 'react';
import { Link } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

interface BlockReferenceProps {
  reference: BlockReference;
  onNavigate?: (blockId: string, pageId?: string) => void;
}

export default function BlockReferenceComponent({
  reference,
  onNavigate,
}: BlockReferenceProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button
          className="inline-flex items-center gap-1 text-primary hover:underline"
          onClick={() => onNavigate?.(reference.blockId, reference.pageId)}
        >
          <Link className="h-3 w-3" />
          <span>{reference.text || `[[${reference.blockId}]]`}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-2">
          <p className="text-sm font-medium">块引用</p>
          <p className="text-xs text-muted-foreground">
            Block ID: {reference.blockId}
          </p>
          {reference.pageId && (
            <p className="text-xs text-muted-foreground">
              Page ID: {reference.pageId}
            </p>
          )}
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              onNavigate?.(reference.blockId, reference.pageId);
              setIsOpen(false);
            }}
          >
            跳转到引用
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
