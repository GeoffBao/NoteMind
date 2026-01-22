import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  FileText,
  Network,
  Sparkles,
  BookOpen,
  Calendar,
  StickyNote,
  Zap,
  Image as ImageIcon,
  Database,
  Settings,
  Plus,
  Search,
  MoreVertical,
  Sparkles as SparklesIcon,
  Edit,
  Star,
  Archive,
  Trash2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import ModuleNavBar from '@/components/ModuleNavBar';
import { useState, useEffect } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface NoteThumbnail {
  id: string;
  type: 'image' | 'text' | 'link';
  content: string; // URL for image, text for text/link
  title?: string;
}

interface Board {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor?: string; // Icon color, YouMind style
  href: string;
  status: 'ready' | 'incubating' | 'planned';
  badge?: string;
  timeAgo?: string;
  notes: NoteThumbnail[]; // Saved notes for thumbnail display
}

interface RecentBoard {
  id: string;
  title: string;
  timeAgo: string;
  href: string;
  notes?: NoteThumbnail[];
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'active' | 'archived'>('active');
  const [recentBoards, setRecentBoards] = useState<RecentBoard[]>([]);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // User-created knowledge area Boards (SN(A)CK system) - YouMind style
  const boards: Board[] = [
    {
      id: 'programming',
      title: 'Programming',
      icon: FileText,
      iconColor: 'text-orange-500',
      href: '/board/programming',
      status: 'ready',
      badge: 'Active',
      timeAgo: '2 hours ago',
      notes: [
        { id: '1', type: 'text', content: 'Skill Allocation Workflow', title: 'Article' },
        { id: '2', type: 'text', content: 'The future of work when...', title: 'Article' },
        { id: '3', type: 'text', content: 'AI-friendly Software Development Trends', title: 'Note' },
      ],
    },
    {
      id: 'ai-creation',
      title: 'AI & Creation',
      icon: Sparkles,
      iconColor: 'text-purple-500',
      href: '/board/ai-creation',
      status: 'ready',
      badge: 'Active',
      timeAgo: '1 day ago',
      notes: [
        { id: '1', type: 'text', content: 'Skills: My AI Evolution Writing Method', title: 'Note' },
        { id: '2', type: 'text', content: 'How AI is Changing the Way', title: 'Article' },
        { id: '3', type: 'text', content: 'democratization AI: Making...', title: 'Article' },
      ],
    },
    {
      id: 'product-management',
      title: 'Product Management',
      icon: StickyNote,
      iconColor: 'text-blue-500',
      href: '/board/product-management',
      status: 'ready',
      badge: 'Active',
      timeAgo: '3 days ago',
      notes: [
        { id: '1', type: 'text', content: 'User Research Methods', title: 'Note' },
        { id: '2', type: 'text', content: 'Product Strategy Framework', title: 'Concept' },
      ],
    },
    {
      id: 'system-pkm',
      title: 'System (PKM)',
      icon: Network,
      iconColor: 'text-green-500',
      href: '/board/system-pkm',
      status: 'ready',
      badge: 'Active',
      timeAgo: '5 hours ago',
      notes: [
        { id: '1', type: 'text', content: 'PKM Workflow Design', title: 'Note' },
        { id: '2', type: 'text', content: 'Knowledge Graph Patterns', title: 'Concept' },
      ],
    },
    {
      id: 'travel-trip',
      title: 'Travel trip',
      icon: Calendar,
      iconColor: 'text-yellow-500',
      href: '/board/travel-trip',
      status: 'ready',
      badge: 'Active',
      timeAgo: '1 week ago',
      notes: [
        { id: '1', type: 'image', content: 'travel-plan.jpg', title: 'Travel Plan' },
      ],
    },
    {
      id: 'artificial-intelligence',
      title: 'Artificial Intelligence',
      icon: SparklesIcon,
      iconColor: 'text-pink-500',
      href: '/board/artificial-intelligence',
      status: 'ready',
      badge: 'Active',
      timeAgo: '2 days ago',
      notes: [
        { id: '1', type: 'text', content: 'AGI: Limitations or Development?', title: 'Article' },
        { id: '2', type: 'text', content: 'Laws and infrastructure must be strong', title: 'Note' },
      ],
    },
    {
      id: 'embodied-ai',
      title: 'Embodied AI',
      icon: Zap,
      iconColor: 'text-indigo-500',
      href: '/board/embodied-ai',
      status: 'incubating',
      badge: 'Incubating',
      timeAgo: '3 days ago',
      notes: [
        { id: '1', type: 'text', content: '2025 Humanoid Robots', title: 'Article' },
      ],
    },
    {
      id: 'chaos',
      title: 'Chaos',
      icon: Database,
      iconColor: 'text-gray-500',
      href: '/board/chaos',
      status: 'incubating',
      badge: 'Incubating',
      timeAgo: '4 days ago',
      notes: [
        { id: '1', type: 'link', content: 'https://t.co/FGLY', title: 'Link' },
      ],
    },
    {
      id: 'ai-product',
      title: 'AI Product',
      icon: BookOpen,
      iconColor: 'text-cyan-500',
      href: '/board/ai-product',
      status: 'incubating',
      badge: 'Incubating',
      timeAgo: '1 week ago',
      notes: [
        { id: '1', type: 'image', content: 'airpods-max.jpg', title: 'AirPods Max' },
      ],
    },
  ];

  // Categories removed

  useEffect(() => {
    // Mock recent activity data - with note thumbnails
    const recents: RecentBoard[] = [
      {
        id: '1',
        title: 'Tuesday, Oct 24th, 2023',
        timeAgo: '2 hours ago',
        href: '/notes?page=oct-24-2023',
        notes: [
          { id: '1', type: 'text', content: 'Review morning standup...', title: 'Block' },
          { id: '2', type: 'text', content: 'Project Alpha notes...', title: 'Block' },
        ],
      },
      {
        id: '2',
        title: 'The Psychology of Money',
        timeAgo: '5 hours ago',
        href: '/library',
        notes: [
          { id: '1', type: 'text', content: 'Wealth is what you don\'t see...', title: 'Highlight' },
          { id: '2', type: 'text', content: 'Building wealth has little...', title: 'Highlight' },
        ],
      },
      {
        id: '3',
        title: 'AI Agents in Daily Productivity',
        timeAgo: 'Yesterday',
        href: '/library',
        notes: [
          { id: '1', type: 'link', content: 'https://example.com/ai-agents', title: 'Article' },
        ],
      },
    ];
    setRecentBoards(recents);
  }, []);


  const filteredBoards = boards;

  return (
    <div className="fixed inset-0 bg-background-light dark:bg-background-dark text-gray-900 dark:text-white transition-colors duration-200 overflow-hidden flex flex-col">
      <ModuleNavBar />
      <div className="flex h-full w-full flex-1 min-h-0">
        {/* Left sidebar - YouMind style, no harsh lines */}
        <aside className="w-64 bg-gray-50/50 dark:bg-gray-900/50 flex flex-col flex-shrink-0 h-full overflow-hidden">
          {/* Logo and top actions - use spacing instead of border */}
          <div className="p-4 pb-6 flex-shrink-0">
            <div className="flex items-center gap-2 mb-4">
              <div className="size-6 bg-primary rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-sm">edit_note</span>
              </div>
              <h1 className="text-xl font-bold font-display tracking-tight">NoteMind</h1>
            </div>
            
            {/* Primary action buttons */}
            <Button 
              className="w-full bg-primary text-white hover:opacity-90 rounded-lg h-10 font-bold text-sm mb-3 transition-all shadow-lg shadow-primary/20"
              onClick={() => {
                // TODO: Open create board dialog
                console.log('Create new board');
              }}
            >
              <span className="material-symbols-outlined text-sm mr-2">add_circle</span>
              New board
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full border-secondary-dark/30 bg-secondary-dark/10 dark:bg-secondary-dark hover:bg-secondary-dark/20 dark:hover:bg-secondary-dark/80 rounded-lg h-10 font-medium mb-4 text-gray-700 dark:text-white"
            >
              <Search className="h-4 w-4 mr-2" />
              Q Search
            </Button>
          </div>

          {/* Recents - scrollable area with spacing */}
          <div className="flex-1 overflow-y-auto px-4 py-2 min-h-0">
            {recentBoards.length > 0 && (
              <div>
                <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3 px-2">
                  Recents
                </div>
                <div className="space-y-1">
                  {recentBoards.map((board) => (
                    <Link
                      key={board.id}
                      to={board.href}
                      className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 dark:hover:bg-secondary-dark/50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                        <span className="truncate">{board.title}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom user info - fixed at bottom, use spacing instead of border */}
          <div className="pt-4 px-4 pb-4 flex-shrink-0 bg-gray-50/50 dark:bg-gray-900/50">
            {/* Free plan card - YouMind style with rounded corners, no border */}
            <div className="bg-secondary-dark/10 dark:bg-secondary-dark rounded-xl p-3 mb-3">
              <div className="text-xs font-medium text-gray-700 dark:text-white mb-2">Free plan</div>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full bg-white dark:bg-secondary-dark/50 border-0 hover:bg-secondary-dark/20 dark:hover:bg-secondary-dark/80 text-xs h-8 text-gray-700 dark:text-white rounded-lg shadow-sm"
              >
                Upgrade your plan
              </Button>
            </div>
            {/* User info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary-dark flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-slate-300" />
                </div>
                <div className="flex flex-col">
                  <p className="text-xs font-bold text-gray-900 dark:text-white">User</p>
                  <p className="text-[10px] text-accent-dark uppercase tracking-wider">Free Plan</p>
                </div>
              </div>
              <Settings className="h-4 w-4 text-accent-dark cursor-pointer hover:opacity-70 transition-opacity" />
            </div>
          </div>
        </aside>

        {/* Main content area - optimized padding, no max-width, full width */}
        <main className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark min-w-0">
          <div className="px-4 py-6 w-full">
            {/* Top title and actions */}
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold font-display text-gray-900 dark:text-white">Boards</h1>
              <div className="flex items-center gap-3">
                <Button 
                  className="btn-youmind h-10 px-4 text-sm font-medium"
                  onClick={() => {
                    // TODO: Open create board dialog
                    console.log('Create new board');
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  New board
                </Button>
                <Button 
                  className="btn-youmind-outline h-10 px-4 text-sm font-medium"
                >
                  <SparklesIcon className="h-4 w-4 mr-2" />
                  Create with AI
                </Button>
              </div>
            </div>

            {/* Recents horizontal scroll - YouMind style, showing note thumbnails */}
            {recentBoards.length > 0 && (
              <div className="mb-8">
                <div className="text-sm font-medium text-accent-dark mb-3">Recents</div>
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  {recentBoards.map((board) => (
                    <Link
                      key={board.id}
                      to={board.href}
                      className="flex-shrink-0 w-48 rounded-xl bg-white dark:bg-secondary-dark/30 hover:shadow-md transition-all duration-200 overflow-hidden group card-hover"
                    >
                      {/* Note thumbnail preview area */}
                      {board.notes && board.notes.length > 0 ? (
                        <div className="h-24 bg-gradient-to-br from-secondary-dark/10 to-secondary-dark/5 dark:from-secondary-dark/50 dark:to-secondary-dark/30 p-2 flex gap-1">
                          {board.notes.slice(0, 3).map((note) => (
                            <div
                              key={note.id}
                              className={cn(
                                'flex-1 rounded-lg overflow-hidden',
                                note.type === 'image'
                                  ? 'bg-gradient-to-br from-gray-100 to-gray-50'
                                  : 'bg-white dark:bg-secondary-dark/50 p-1'
                              )}
                            >
                              {note.type === 'image' ? (
                                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                  <ImageIcon className="h-3 w-3 text-primary/60" />
                                </div>
                              ) : (
                                <div className="text-[7px] text-gray-600 dark:text-gray-300 line-clamp-3 leading-tight">
                                  {note.content.substring(0, 40)}
                                  {note.content.length > 40 && '...'}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="h-24 bg-gradient-to-br from-secondary-dark/10 to-secondary-dark/5 dark:from-secondary-dark/50 dark:to-secondary-dark/30" />
                      )}
                      <div className="p-3">
                        <div className="text-sm font-medium text-gray-900 mb-1 truncate transition-colors">
                          {board.title}
                        </div>
                        <div className="text-xs text-gray-500">{board.timeAgo}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Tabs - YouMind style with rounded corners */}
            <div className="flex items-center gap-2 mb-6">
              <button
                onClick={() => setActiveTab('active')}
                className={cn(
                  'px-4 py-2 text-xs font-medium transition-all duration-200 rounded-lg',
                  activeTab === 'active'
                    ? 'text-primary bg-primary/10 dark:bg-secondary-dark'
                    : 'text-accent-dark hover:text-gray-700 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-secondary-dark/50'
                )}
              >
                Active
              </button>
              <button
                onClick={() => setActiveTab('archived')}
                className={cn(
                  'px-4 py-2 text-xs font-medium transition-all duration-200 rounded-lg',
                  activeTab === 'archived'
                    ? 'text-primary bg-primary/10 dark:bg-secondary-dark'
                    : 'text-accent-dark hover:text-gray-700 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-secondary-dark/50'
                )}
              >
                Archived
              </button>
            </div>

            {/* Boards grid - YouMind style */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBoards.map((board) => {
                const Icon = board.icon;
                return (
                  <div
                    key={board.id}
                    className="group relative bg-white dark:bg-secondary-dark/30 rounded-xl hover:shadow-md transition-all duration-200 overflow-hidden card-hover"
                  >
                    {/* Card content - YouMind style layout */}
                    <Link to={board.href} className="block">
                      {/* Top: icon and menu */}
                      <div className="p-4 pb-3">
                        <div className="flex items-start justify-between mb-3">
                          {/* Icon - YouMind style, colored icon */}
                          <div className={cn(
                            'p-2 rounded-lg',
                            board.iconColor || 'text-primary'
                          )}>
                            <Icon className={cn(
                              'h-6 w-6',
                              board.iconColor || 'text-primary'
                            )} />
                          </div>
                          
                          {/* Top right: menu button (shown on hover) */}
                          <div className="flex items-center gap-2">
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-base font-semibold text-gray-900 mb-2 transition-colors">
                          {board.title}
                        </h3>

                        {/* Timestamp */}
                        {board.timeAgo && (
                          <div className="text-xs text-gray-500 mb-3">
                            {board.timeAgo}
                          </div>
                        )}
                      </div>

                      {/* Bottom: Note thumbnail preview area - YouMind style */}
                      {board.notes && board.notes.length > 0 && (
                        <div className="px-4 pb-4">
                          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
                            {board.notes.slice(0, 3).map((note) => (
                              <div
                                key={note.id}
                                className={cn(
                                  'flex-shrink-0 rounded-lg overflow-hidden',
                                  note.type === 'image'
                                    ? 'w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-50 dark:from-secondary-dark/50 dark:to-secondary-dark/30'
                                    : 'w-20 h-16 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-secondary-dark/30 dark:to-secondary-dark/50 p-1.5'
                                )}
                                title={note.title}
                              >
                                {note.type === 'image' ? (
                                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                    <ImageIcon className="h-4 w-4 text-primary/60" />
                                  </div>
                                ) : note.type === 'link' ? (
                                  <div className="w-full h-full flex flex-col justify-between">
                                    <div className="text-[8px] text-accent-dark truncate">
                                      {note.content.replace(/^https?:\/\//, '').substring(0, 15)}...
                                    </div>
                                    <div className="text-[6px] text-accent-dark/60 truncate">
                                      {note.title}
                                    </div>
                                  </div>
                                ) : (
                                  <div className="w-full h-full flex flex-col justify-between">
                                    <div className="text-[9px] text-gray-700 dark:text-gray-300 line-clamp-2 leading-tight">
                                      {note.content.substring(0, 30)}
                                      {note.content.length > 30 && '...'}
                                    </div>
                                    {note.title && (
                                      <div className="text-[6px] text-accent-dark/60 mt-0.5 truncate">
                                        {note.title}
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}
                            {board.notes.length > 3 && (
                              <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-secondary-dark/5 dark:bg-secondary-dark/30 flex items-center justify-center">
                                <span className="text-xs text-accent-dark">+{board.notes.length - 3}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </Link>

                    {/* Top right menu button - YouMind style */}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <DropdownMenu open={openMenuId === board.id} onOpenChange={(open) => setOpenMenuId(open ? board.id : null)}>
                        <DropdownMenuTrigger asChild>
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                            }}
                            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-secondary-dark/50 transition-colors"
                          >
                            <MoreVertical className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                          <DropdownMenuItem onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit...
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <Star className="h-4 w-4 mr-2" />
                            Favorite
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <Archive className="h-4 w-4 mr-2" />
                            Archive
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                            className="text-red-600 focus:text-red-600"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
