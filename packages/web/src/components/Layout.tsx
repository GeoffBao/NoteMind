import { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import ModuleNavBar from './ModuleNavBar';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isNotes = location.pathname === '/notes' || location.pathname.startsWith('/notes/');
  const isLibrary = location.pathname === '/library';
  const isDailyReview = location.pathname === '/daily-review';
  const isBoard = location.pathname.startsWith('/board/');
  const isJournals = location.pathname.startsWith('/journals');
  const isGraph = location.pathname === '/graph';

  // These pages use full-screen layout, no main Layout needed
  if (isHome || isNotes || isLibrary || isDailyReview || isBoard || isJournals || isGraph) {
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
