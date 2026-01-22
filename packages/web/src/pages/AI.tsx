import { useState } from 'react';
import AIChat from '@/components/ai/AIChat';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { MessageSquare, FileText, Tags } from 'lucide-react';
import { getAIService } from '@/services/ai';

export default function AI() {
  const [summary, setSummary] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [inputText, setInputText] = useState('');

  const handleSummarize = async () => {
    if (!inputText.trim()) return;

    try {
      const aiService = getAIService({
        model: 'openai',
        apiKey: import.meta.env.VITE_OPENAI_API_KEY,
      });

      const result = await aiService.summarize(inputText);
      setSummary(result);
    } catch (error) {
      console.error('Summarize error:', error);
      setSummary('总结失败，请检查API配置。');
    }
  };

  const handleGenerateTags = async () => {
    if (!inputText.trim()) return;

    try {
      const aiService = getAIService({
        model: 'openai',
        apiKey: import.meta.env.VITE_OPENAI_API_KEY,
      });

      const result = await aiService.generateTags(inputText);
      setTags(result);
    } catch (error) {
      console.error('Generate tags error:', error);
      setTags([]);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">AI 增强</h1>
        <p className="text-muted-foreground">
          YouMind 风格的AI分析和创作功能
        </p>
      </div>

      <Tabs defaultValue="chat" className="space-y-4">
        <TabsList>
          <TabsTrigger value="chat" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            对话
          </TabsTrigger>
          <TabsTrigger value="summarize" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            总结
          </TabsTrigger>
          <TabsTrigger value="tags" className="flex items-center gap-2">
            <Tags className="h-4 w-4" />
            标签
          </TabsTrigger>
        </TabsList>

        <TabsContent value="chat" className="h-[600px]">
          <AIChat />
        </TabsContent>

        <TabsContent value="summarize" className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">输入文本</label>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="输入要总结的内容..."
              className="w-full min-h-[200px] px-4 py-2 border rounded-md bg-background"
            />
            <Button onClick={handleSummarize}>生成总结</Button>
          </div>
          {summary && (
            <div className="p-4 border rounded-lg bg-muted">
              <h3 className="font-semibold mb-2">总结</h3>
              <p className="text-sm whitespace-pre-wrap">{summary}</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="tags" className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">输入文本</label>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="输入要生成标签的内容..."
              className="w-full min-h-[200px] px-4 py-2 border rounded-md bg-background"
            />
            <Button onClick={handleGenerateTags}>生成标签</Button>
          </div>
          {tags.length > 0 && (
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">生成的标签</h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
