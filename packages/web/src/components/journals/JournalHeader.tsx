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
    <header className="h-12 border-b border-slate-200 dark:border-[#29382e] bg-white dark:bg-[#111813] flex items-center px-6">
      <nav className="flex items-center gap-2 text-sm">
        <Link
          to="/journals"
          className="text-slate-500 dark:text-[#9db8a6] hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          Journals
        </Link>
        <span className="text-slate-400 dark:text-[#9db8a6]">/</span>
        <span className="text-slate-900 dark:text-white font-medium">{formatDate(date)}</span>
      </nav>
    </header>
  );
}
