/**
 * 数据库种子数据
 * 用于初始化示例数据
 */

import { getDatabase } from '../db.js';

export function seedDatabase() {
  const db = getDatabase();

  try {
    // 创建示例Source和ContentCard
    const source1 = db.createSource({
      type: 'article',
      title: 'The Future of AI Agents in Daily Productivity',
      url: 'https://example.com/article-1',
      content: `In the rapidly evolving landscape of personal productivity, we are witnessing a fundamental shift. We are moving from the era of "Tools for Thought" to the era of "Agents of Thought." This transition is not just semantic; it represents a change in how we interact with our own digital memory.

For decades, the burden of organization has rested squarely on the shoulders of the user. We tag, we link, we categorize, and we archive. Yet, as the volume of information grows exponentially, the overhead of maintenance often outweighs the benefits of retrieval.

## The Reactive to Proactive Shift

What makes an AI agent different from a standard search algorithm? It's agency. An agent doesn't just wait for you to search for "that meeting note from March." It surfaces the note automatically because it sees you've just joined a calendar event with the same participants. This proactive retrieval reduces cognitive load, allowing the human brain to stay in the flow state longer.

Imagine a workspace where your notes aren't just static text, but live nodes that talk to each other. When you highlight a passage in an article about machine learning, your NoteMind library could automatically suggest three other related articles you read six months ago, highlighting the contradictions or synergies between them.

This is the promise of the second brain brought to life through intelligent orchestration. It's not about replacing human thought, but about augmenting it with a persistent, intelligent partner that never forgets.`,
      metadata: {
        author: 'David Chen',
        date: 'May 12, 2024',
        readTime: 8,
      },
    });

    db.createContentCard({
      sourceId: source1.id,
      title: source1.title,
      excerpt: 'How autonomous agents are reshaping our digital workflows and the way we organize information...',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4EqsUYdqOB_rQY7Auy3pQ9I8csXFikVyLXq_Wl6Pblaxkeum5Gvrpx6dfAnTnWJ2p7EOoU2QSPtmO111ZXq6SAaNE-W0UC9xyzcQSj5B0Xd3IRVfoVsXBRmWOvAHJGTRB6nZHXBB3IqZKfmbkbqmvgVRgQpOajT1ZJmKywOZwLmiN1cVu1x6HNctVbQPFM7I3v42Jl6ftD8nu68X_HPlmYSahSue3yh96FRLFAxlM_qBOvMT4UGbazw3u3J5WuYwF5-R_4jIm9ZD2',
      sourceType: 'medium',
      readTime: 8,
      status: 'inbox',
    });

    // 创建高亮
    const highlight1 = db.createHighlight({
      sourceId: source1.id,
      text: 'Tools for Thought',
      position: 100,
    });

    const highlight2 = db.createHighlight({
      sourceId: source1.id,
      text: 'Agents of Thought',
      position: 120,
    });

    // 创建AI摘要
    db.createAISummary({
      sourceId: source1.id,
      summaryText: `• AI agents are evolving from passive tools to active workflow participants that can anticipate user needs.
• The biggest bottleneck remains integration between disparate platforms (Slack, Notion, NoteMind).
• Privacy-first, local-running LLMs are the next frontier for knowledge security in 2024.`,
      model: 'gpt-4',
    });

    // 创建Daily Review
    const today = new Date().toISOString().split('T')[0];
    db.createDailyReview({
      highlightId: highlight1.id,
      reviewDate: today,
      status: 'pending',
    });

    // 创建RSS Feeds
    db.createRssFeed({
      name: 'The Verge',
      url: 'https://www.theverge.com/rss/index.xml',
      iconColor: 'orange',
    });

    db.createRssFeed({
      name: 'Medium Tech',
      url: 'https://medium.com/feed/tag/technology',
      iconColor: 'green',
    });

    console.log('Database seeded with sample data');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}
