import { Link } from 'react-router-dom';

interface JournalHeaderProps {
  date: string; // YYYY-MM-DD
  title: string;
}

export default function JournalHeader({ date, title }: JournalHeaderProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <header className="h-14 flex items-center justify-between px-6 bg-white/80 dark:bg-[#0a0c0a]/80 backdrop-blur-md z-10">
      {/* 面包屑导航 - 参考LogseqHeader设计 */}
      <div className="flex items-center gap-4 flex-1">
        <Link 
          to="/" 
          className="flex items-center gap-2 hover:opacity-80 transition-opacity mr-2"
          title="返回首页"
        >
          <div className="size-6 bg-primary rounded flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-xs">edit_note</span>
          </div>
          <span className="text-sm font-bold font-display text-slate-900 dark:text-white">NoteMind</span>
        </Link>
        <div className="flex items-center gap-1 text-slate-400 dark:text-[#9db8a6] text-sm font-medium">
          <Link
            to="/journals"
            className="hover:text-primary transition-colors"
          >
            Journals
          </Link>
          <span className="text-xs">/</span>
          <span className="text-slate-900 dark:text-white">{formatDate(date)}</span>
        </div>
      </div>
    </header>
  );
}
