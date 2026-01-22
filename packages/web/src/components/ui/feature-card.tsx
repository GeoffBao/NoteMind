import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';
import { Button } from './button';
import { Badge } from './badge';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
  variant?: 'primary' | 'secondary';
  badge?: string;
  badgeVariant?: 'default' | 'accent' | 'success';
  actions?: ReactNode;
  className?: string;
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  href,
  variant = 'secondary',
  badge,
  badgeVariant = 'default',
  actions,
  className,
}: FeatureCardProps) {
  const isPrimary = variant === 'primary';
  const iconSize = isPrimary ? 'h-12 w-12' : 'h-8 w-8';
  const padding = isPrimary ? 'p-8' : 'p-6';
  const border = isPrimary
    ? 'border-2 hover:border-primary'
    : 'border hover:border-primary/50';

  const content = (
    <div
      className={cn(
        'group relative rounded-xl transition-all cursor-pointer',
        padding,
        border,
        'hover:shadow-lg hover:shadow-primary/5',
        'bg-card',
        className
      )}
    >
      {badge && (
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <Badge variant={badgeVariant}>{badge}</Badge>
        </div>
      )}

      <div className="space-y-4">
        <div
          className={cn(
            'inline-flex items-center justify-center rounded-lg',
            isPrimary
              ? 'bg-primary/10 text-primary p-3'
              : 'bg-muted text-primary p-2'
          )}
        >
          <Icon className={iconSize} />
        </div>

        <div className="space-y-2">
          <h3
            className={cn(
              'font-semibold',
              isPrimary ? 'text-2xl' : 'text-lg'
            )}
          >
            {title}
          </h3>
          <p
            className={cn(
              'text-muted-foreground',
              isPrimary ? 'text-base' : 'text-sm'
            )}
          >
            {description}
          </p>
        </div>

        {actions && <div className="flex gap-2 flex-wrap">{actions}</div>}
      </div>
    </div>
  );

  if (href) {
    return <Link to={href}>{content}</Link>;
  }

  return content;
}
