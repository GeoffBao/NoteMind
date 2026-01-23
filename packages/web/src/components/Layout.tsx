import { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import ModuleNavBar from './ModuleNavBar';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isJournal = location.pathname === '/journal' || location.pathname.startsWith('/journal/');
  const isInbox = location.pathname === '/inbox';
  const isRecall = location.pathname === '/recall';
  const isBoard = location.pathname.startsWith('/board/');
  const isTasks = location.pathname.startsWith('/tasks');
  const isGraph = location.pathname === '/graph';

  // These pages use full-screen layout, no main Layout needed
  if (isHome || isJournal || isInbox || isRecall || isBoard || isTasks || isGraph) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-background">
      <ModuleNavBar className="sticky top-0 z-50" />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
