import { cn } from '@/lib/utils';

interface LogseqCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}

export default function LogseqCheckbox({
  checked,
  onChange,
  className,
}: LogseqCheckboxProps) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={cn(
        'inline-flex items-center justify-center w-4 h-4 border rounded-sm transition-colors',
        checked
          ? 'bg-[#60A5FA] border-[#60A5FA]'
          : 'bg-white border-[#CBD5E0]',
        className
      )}
      aria-checked={checked}
      role="checkbox"
    >
      {checked && (
        <svg
          className="w-3 h-3 text-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M5 13l4 4L19 7" />
        </svg>
      )}
    </button>
  );
}
