/**
 * AI服务集成
 * 支持多模型：OpenAI、Claude、Ollama
 */

export type AIModel = 'openai' | 'claude' | 'ollama';

export interface AIConfig {
  model: AIModel;
  apiKey?: string;
  baseURL?: string;
  modelName?: string; // 如 'gpt-4', 'claude-3-opus', 'llama2'
}

export interface AIPrompt {
  system?: string;
  user: string;
}

export class AIService {
  private config: AIConfig;

  constructor(config: AIConfig) {
    this.config = config;
  }

  async chat(prompt: AIPrompt): Promise<string> {
    switch (this.config.model) {
      case 'openai':
        return this.chatOpenAI(prompt);
      case 'claude':
        return this.chatClaude(prompt);
      case 'ollama':
        return this.chatOllama(prompt);
      default:
        throw new Error(`Unsupported model: ${this.config.model}`);
    }
  }

  async summarize(text: string): Promise<string> {
    return this.chat({
      system: '你是一个专业的总结助手，请用简洁的语言总结以下内容。',
      user: `请总结以下内容：\n\n${text}`,
    });
  }

  async classify(text: string, categories: string[]): Promise<string> {
    return this.chat({
      system: `你是一个分类助手。请将内容分类到以下类别之一：${categories.join(', ')}`,
      user: `请分类以下内容：\n\n${text}`,
    });
  }

  async generateTags(text: string): Promise<string[]> {
    const response = await this.chat({
      system: '你是一个标签生成助手。请为内容生成3-5个相关标签，用逗号分隔。',
      user: `请为以下内容生成标签：\n\n${text}`,
    });
    return response.split(',').map((tag) => tag.trim());
  }

  private async chatOpenAI(prompt: AIPrompt): Promise<string> {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.config.apiKey}`,
      },
      body: JSON.stringify({
        model: this.config.modelName || 'gpt-4',
        messages: [
          ...(prompt.system ? [{ role: 'system', content: prompt.system }] : []),
          { role: 'user', content: prompt.user },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  }

  private async chatClaude(prompt: AIPrompt): Promise<string> {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': this.config.apiKey || '',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: this.config.modelName || 'claude-3-opus-20240229',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: prompt.system
              ? `${prompt.system}\n\n${prompt.user}`
              : prompt.user,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`Claude API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.content[0].text;
  }

  private async chatOllama(prompt: AIPrompt): Promise<string> {
    const baseURL = this.config.baseURL || 'http://localhost:11434';
    const model = this.config.modelName || 'llama2';

    const response = await fetch(`${baseURL}/api/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        prompt: prompt.system
          ? `${prompt.system}\n\n${prompt.user}`
          : prompt.user,
        stream: false,
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.response;
  }
}

// 单例实例
let aiServiceInstance: AIService | null = null;

export function getAIService(config?: AIConfig): AIService {
  if (!aiServiceInstance && config) {
    aiServiceInstance = new AIService(config);
  }
  if (!aiServiceInstance) {
    throw new Error('AIService not initialized. Please provide config.');
  }
  return aiServiceInstance;
}

export function initializeAI(config: AIConfig): void {
  aiServiceInstance = new AIService(config);
}
