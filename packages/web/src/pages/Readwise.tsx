import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus, BookOpen, Rss, FileText } from 'lucide-react';

interface ReadLaterItem {
  url: string;
  title: string;
  timestamp: number;
}

interface RSSFeed {
  id: string;
  name: string;
  url: string;
}

export default function Readwise() {
  const [readLater, setReadLater] = useState<ReadLaterItem[]>([]);
  const [feeds, setFeeds] = useState<RSSFeed[]>([]);
  const [activeTab, setActiveTab] = useState<'library' | 'feed' | 'readlater'>('library');

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">阅读管理</h1>
        <p className="text-muted-foreground">
          Readwise 风格的阅读和内容管理
        </p>
      </div>

      <div className="flex gap-2 border-b">
        <Button
          variant={activeTab === 'library' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('library')}
        >
          <BookOpen className="h-4 w-4 mr-2" />
          Library
        </Button>
        <Button
          variant={activeTab === 'feed' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('feed')}
        >
          <Rss className="h-4 w-4 mr-2" />
          Feed
        </Button>
        <Button
          variant={activeTab === 'readlater' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('readlater')}
        >
          <FileText className="h-4 w-4 mr-2" />
          稍后读
        </Button>
      </div>

      <div className="space-y-4">
        {activeTab === 'library' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Library</h2>
            <p className="text-muted-foreground">所有保存的内容将显示在这里</p>
          </div>
        )}

        {activeTab === 'feed' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">RSS Feeds</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                添加 Feed
              </Button>
            </div>
            {feeds.length === 0 ? (
              <p className="text-muted-foreground">还没有订阅任何 RSS Feed</p>
            ) : (
              <div className="space-y-2">
                {feeds.map((feed) => (
                  <div key={feed.id} className="p-4 border rounded-lg">
                    <h3 className="font-medium">{feed.name}</h3>
                    <p className="text-sm text-muted-foreground">{feed.url}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'readlater' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">稍后读</h2>
            {readLater.length === 0 ? (
              <p className="text-muted-foreground">
                使用浏览器插件保存的页面将显示在这里
              </p>
            ) : (
              <div className="space-y-2">
                {readLater.map((item, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <h3 className="font-medium">{item.title}</h3>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline"
                    >
                      {item.url}
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
