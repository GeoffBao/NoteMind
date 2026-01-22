import { useState, useEffect } from 'react';
import { Page, Link } from '@notemind/shared';
import KnowledgeGraph from '@/components/graph/KnowledgeGraph';
import { useNavigate } from 'react-router-dom';

export default function Graph() {
  const navigate = useNavigate();
  const [pages, setPages] = useState<Page[]>([]);
  const [links, setLinks] = useState<Link[]>([]);

  // 初始化示例数据
  useEffect(() => {
    const examplePages: Page[] = [
      {
        id: 'page-1',
        title: '知识管理',
        slug: 'knowledge-management',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'page-2',
        title: '双向链接',
        slug: 'bidirectional-links',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'page-3',
        title: '块引用',
        slug: 'block-references',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    const exampleLinks: Link[] = [
      {
        id: 'link-1',
        sourceId: 'page-1',
        targetId: 'page-2',
        sourceType: 'page',
        targetType: 'page',
        createdAt: new Date(),
      },
      {
        id: 'link-2',
        sourceId: 'page-1',
        targetId: 'page-3',
        sourceType: 'page',
        targetType: 'page',
        createdAt: new Date(),
      },
    ];

    setPages(examplePages);
    setLinks(exampleLinks);
  }, []);

  const handleNodeClick = (nodeId: string) => {
    const page = pages.find((p) => p.id === nodeId);
    if (page) {
      navigate(`/logseq?page=${page.slug}`);
    }
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="border-b p-4">
        <h1 className="text-2xl font-bold">知识图谱</h1>
        <p className="text-sm text-muted-foreground mt-1">
          基于双向链接自动生成的知识网络
        </p>
      </div>
      <div className="flex-1">
        <KnowledgeGraph
          pages={pages}
          links={links}
          onNodeClick={handleNodeClick}
        />
      </div>
    </div>
  );
}
