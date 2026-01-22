import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Search,
  Sparkles,
  Plus,
  MessageSquare,
  FileText,
  BookOpen,
  Lightbulb,
  Network,
  Image as ImageIcon,
  Link as LinkIcon,
  MoreVertical,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Material, MaterialType } from '@notemind/shared';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Board() {
  const { id } = useParams<{ id: string }>();
  const [boardTitle, setBoardTitle] = useState('Programming');
  const [materials, setMaterials] = useState<Material[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [chatRecords, setChatRecords] = useState<Array<{ id: string; title: string }>>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  // Mock data
  useEffect(() => {
    // Mock Materials data
    const mockMaterials: Material[] = [
      {
        id: '1',
        type: 'source',
        title: 'Skill Allocation Workflow',
        thumbnailUrl: 'https://via.placeholder.com/200x150',
        excerpt: 'A comprehensive guide to skill allocation...',
        sourceType: 'article',
        boardId: id || '',
        createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
      },
      {
        id: '2',
        type: 'source',
        title: 'The future of work when everyone is worried...',
        thumbnailUrl: 'https://via.placeholder.com/200x150',
        excerpt: 'But I can\'t help but think that there is...',
        sourceType: 'article',
        boardId: id || '',
        createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
      },
      {
        id: '3',
        type: 'note',
        title: 'AI-friendly Software Development Trends',
        thumbnailUrl: 'https://via.placeholder.com/200x150',
        excerpt: 'Deterministic software... 1, AI-friendly interaction transformation...',
        noteType: 'atomic',
        boardId: id || '',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
      {
        id: '4',
        type: 'knowledge',
        title: 'React Hooks',
        thumbnailUrl: 'https://via.placeholder.com/200x150',
        excerpt: 'React Hooks patterns and best practices',
        knowledgeType: 'topic',
        boardId: id || '',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
    ];
    setMaterials(mockMaterials);

    // Mock AI Chat records
    setChatRecords([
      { id: '1', title: 'Skill Allocation Workflow' },
      { id: '2', title: 'The future of work when work is m...' },
      { id: '3', title: 'AI-friendly Development...' },
    ]);
  }, [id]);

  const getMaterialIcon = (material: Material) => {
    if (material.type === 'source') {
      switch (material.sourceType) {
        case 'article':
          return FileText;
        case 'video':
          return LinkIcon;
        case 'book':
          return BookOpen;
        default:
          return FileText;
      }
    } else if (material.type === 'note') {
      return FileText;
    } else if (material.type === 'knowledge') {
      return Lightbulb;
    } else {
      return Network;
    }
  };

  const getMaterialLabel = (material: Material) => {
    if (material.type === 'source') {
      return material.sourceType === 'article' ? '📄 Article' : '📚 Source';
    } else if (material.type === 'note') {
      return material.noteType === 'atomic' ? '⚛️ Atomic Note' : '✏️ Note';
    } else if (material.type === 'knowledge') {
      return '🧠 Concept';
    } else {
      return '🧑‍🎨 Creation';
    }
  };

  const filteredMaterials = materials.filter((m) =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.excerpt?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark text-gray-900 dark:text-white transition-colors duration-200">
      {/* Left sidebar - YouMind style, no harsh lines */}
      <aside className="w-64 flex-shrink-0 bg-gray-50/50 dark:bg-gray-900/50 flex flex-col h-screen overflow-hidden">
        <div className="flex flex-col gap-6 flex-1 overflow-y-auto min-h-0 p-4">
          {/* Logo and back */}
          <div className="flex flex-col px-3 flex-shrink-0">
            <Link to="/" className="flex items-center gap-2 mb-1 hover:opacity-80 transition-opacity cursor-pointer">
              <div className="size-6 bg-primary rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-sm">edit_note</span>
              </div>
              <h1 className="text-xl font-bold font-display tracking-tight">NoteMind</h1>
            </Link>
            <p className="text-accent-dark text-xs font-normal">Board: {boardTitle}</p>
          </div>

          {/* Navigation buttons */}
          <div className="flex gap-2 px-3">
            <button className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary-dark/10 dark:hover:bg-secondary-dark/50 transition-colors">
              <Search className="h-4 w-4 text-gray-600 dark:text-white" />
            </button>
            <button className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary-dark/10 dark:hover:bg-secondary-dark/50 transition-colors">
              <Sparkles className="h-4 w-4 text-gray-600 dark:text-white" />
            </button>
          </div>

          {/* AI Chat history list */}
          <nav className="flex flex-col gap-1 px-3">
            <div className="text-xs font-medium text-accent-dark uppercase tracking-wider mb-2">AI Chat History</div>
            {chatRecords.map((record) => (
              <button
                key={record.id}
                onClick={() => setActiveChatId(record.id)}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left',
                  activeChatId === record.id
                    ? 'bg-primary/10 dark:bg-secondary-dark text-primary dark:text-white'
                    : 'hover:bg-secondary-dark/10 dark:hover:bg-secondary-dark/50'
                )}
              >
                <span className="material-symbols-outlined text-gray-600 dark:text-white text-sm">chat_bubble</span>
                <p className="text-sm font-medium truncate">{record.title}</p>
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom button */}
        <div className="flex flex-col gap-4 px-3 flex-shrink-0 p-4 pt-0 mt-auto">
          <Button className="flex items-center justify-center gap-2 w-full py-2.5 bg-primary text-white rounded-lg font-bold text-sm tracking-wide shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-sm">add_circle</span>
            <span>New Chat</span>
          </Button>
        </div>
      </aside>

      {/* Main content area - YouMind style */}
      <main className="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-background-dark">
        {/* Top Header - no border, use spacing */}
        <header className="h-16 flex items-center justify-between px-6 gap-4 bg-background-light dark:bg-background-dark">
          <div className="flex-1 max-w-2xl">
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-accent-dark">search</span>
              <input
                type="text"
                placeholder="Search materials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-secondary-dark/10 dark:bg-secondary-dark border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-primary/50 text-gray-900 dark:text-white placeholder:text-accent-dark"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button className="flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-bold text-sm tracking-wide shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-sm">add_circle</span>
              <span>Add Material</span>
            </Button>
            <button className="p-2 rounded-lg hover:bg-secondary-dark/20 text-gray-600 dark:text-white">
              <span className="material-symbols-outlined">sync</span>
            </button>
          </div>
        </header>

        {/* Materials content area */}
        <section className="flex-1 overflow-y-auto p-6 bg-background-light/50 dark:bg-background-dark/50">
          <div className="mb-6">
            <h1 className="text-2xl font-bold font-display text-gray-900 dark:text-white mb-2">Materials</h1>
            <p className="text-sm text-accent-dark">All sources, notes, and concepts in this board</p>
          </div>

          {/* Materials grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMaterials.map((material) => {
              const Icon = getMaterialIcon(material);
              return (
                <div
                  key={material.id}
                  className="group relative bg-background-light dark:bg-background-dark rounded-lg border border-secondary-dark/30 overflow-hidden hover:shadow-md transition-all duration-200 cursor-pointer"
                >
                  {/* Thumbnail */}
                  {material.thumbnailUrl ? (
                    <div className="w-full h-48 bg-secondary-dark/10 dark:bg-secondary-dark/50 overflow-hidden">
                      <img
                        src={material.thumbnailUrl}
                        alt={material.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-48 bg-secondary-dark/10 dark:bg-secondary-dark/50 flex items-center justify-center">
                      <Icon className="h-12 w-12 text-accent-dark/40" />
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">{material.title}</h3>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-accent-dark">{getMaterialLabel(material)}</span>
                      <span className="text-xs text-accent-dark">
                        {new Date(material.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                    {material.excerpt && (
                      <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">{material.excerpt}</p>
                    )}
                  </div>

                  {/* Action menu (shown on hover) */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 bg-background-light/90 dark:bg-secondary-dark/90">
                          <MoreVertical className="h-4 w-4 text-gray-600 dark:text-white" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-background-light dark:bg-background-dark border-secondary-dark/30">
                        <DropdownMenuItem className="text-gray-900 dark:text-white">Edit</DropdownMenuItem>
                        <DropdownMenuItem className="text-gray-900 dark:text-white">Add to Creation</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Right sidebar: AI Chatbot - Library style */}
      <aside className="w-80 flex-shrink-0 border-l border-secondary-dark/30 bg-background-light dark:bg-background-dark flex flex-col">
        {/* Top actions */}
        <div className="h-16 border-b border-secondary-dark/30 flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-xs font-medium text-accent-dark hover:text-gray-900 dark:hover:text-white rounded-lg hover:bg-secondary-dark/10 dark:hover:bg-secondary-dark/50 transition-colors">
              Upgrade
            </button>
            <div className="flex gap-1">
              <button className="p-1.5 rounded-lg hover:bg-secondary-dark/20 text-gray-600 dark:text-white">
                <span className="material-symbols-outlined text-sm">chevron_left</span>
              </button>
              <button className="p-1.5 rounded-lg hover:bg-secondary-dark/20 text-gray-600 dark:text-white">
                <span className="material-symbols-outlined text-sm">chevron_right</span>
              </button>
            </div>
          </div>
        </div>

        {/* AI conversation content area */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-4">
            <div className="text-sm text-gray-900 dark:text-white leading-relaxed">
              <p className="mb-4">
                <strong className="text-gray-900 dark:text-white">Taste:</strong> Curating and editing high-quality content.
              </p>
              <p className="mb-4">
                <strong className="text-gray-900 dark:text-white">Perspective:</strong> Expanding cognitive bandwidth.
              </p>
              <p className="mb-4">
                <strong className="text-gray-900 dark:text-white">Persuasiveness:</strong> Creating content that people care about.
              </p>
              <p className="mb-4">
                <strong className="text-gray-900 dark:text-white">Technology and AI Collaboration:</strong> Delegating mechanical tasks to AI, retaining human touch and judgment.
              </p>
              <p className="mb-4">
                <strong className="text-gray-900 dark:text-white">Suggestions for Developers (specifically for the "Programming" section):</strong> Shifting from "coding" to "product + storytelling + community building," using AI for prototyping, testing, and maintenance, while focusing on problem selection, product decisions, and user communication.
              </p>
            </div>
          </div>
        </div>

        {/* Input field */}
        <div className="p-4 border-t border-secondary-dark/30">
          <div className="flex items-center gap-2 mb-2">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Ask anything"
                className="w-full bg-secondary-dark/10 dark:bg-secondary-dark border-none rounded-lg py-2 pl-4 pr-10 text-sm focus:ring-1 focus:ring-primary/50 text-gray-900 dark:text-white placeholder:text-accent-dark"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg hover:bg-secondary-dark/20 text-gray-600 dark:text-white">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button className="p-2 rounded-lg hover:bg-secondary-dark/20 text-gray-600 dark:text-white">
              <MessageSquare className="h-4 w-4" />
            </button>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 h-8 bg-secondary-dark/10 dark:bg-secondary-dark text-gray-700 dark:text-white rounded-full px-3 text-xs font-medium hover:bg-secondary-dark/20 dark:hover:bg-secondary-dark/80 transition-colors">
              Overview
            </button>
            <button className="flex-1 h-8 bg-secondary-dark/10 dark:bg-secondary-dark text-gray-700 dark:text-white rounded-full px-3 text-xs font-medium hover:bg-secondary-dark/20 dark:hover:bg-secondary-dark/80 transition-colors">
              Briefing
            </button>
            <button className="flex-1 h-8 bg-secondary-dark/10 dark:bg-secondary-dark text-gray-700 dark:text-white rounded-full px-3 text-xs font-medium hover:bg-secondary-dark/20 dark:hover:bg-secondary-dark/80 transition-colors">
              Blog post
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
