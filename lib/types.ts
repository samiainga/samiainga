export type MessageRole = 'user' | 'assistant' | 'system';

export interface MessageContent {
  type: 'text' | 'image' | 'video';
  text?: string;
  imageUrl?: string;
  videoUrl?: string;
  imageData?: string;
  videoFrames?: string[];
}

export interface Message {
  id: string;
  role: MessageRole;
  content: MessageContent[];
  timestamp: number;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}

export type AIProvider = 'openai' | 'anthropic' | 'google' | 'custom';

export interface AIModel {
  id: string;
  name: string;
  provider: AIProvider;
  supportsVision: boolean;
  maxTokens: number;
}

export interface AISettings {
  provider: AIProvider;
  model: string;
  apiKey: string;
  temperature: number;
  maxTokens: number;
  systemPrompt: string;
}

export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  aiSettings: Record<AIProvider, Partial<AISettings>>;
  currentProvider: AIProvider;
  currentModel: string;
}

export const AI_MODELS: AIModel[] = [
  {
    id: 'gpt-4-vision-preview',
    name: 'GPT-4 Vision',
    provider: 'openai',
    supportsVision: true,
    maxTokens: 4096,
  },
  {
    id: 'gpt-4-turbo-preview',
    name: 'GPT-4 Turbo',
    provider: 'openai',
    supportsVision: true,
    maxTokens: 4096,
  },
  {
    id: 'gpt-4',
    name: 'GPT-4',
    provider: 'openai',
    supportsVision: false,
    maxTokens: 8192,
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    provider: 'openai',
    supportsVision: false,
    maxTokens: 4096,
  },
  {
    id: 'claude-3-opus-20240229',
    name: 'Claude 3 Opus',
    provider: 'anthropic',
    supportsVision: true,
    maxTokens: 4096,
  },
  {
    id: 'claude-3-sonnet-20240229',
    name: 'Claude 3 Sonnet',
    provider: 'anthropic',
    supportsVision: true,
    maxTokens: 4096,
  },
  {
    id: 'claude-3-haiku-20240307',
    name: 'Claude 3 Haiku',
    provider: 'anthropic',
    supportsVision: true,
    maxTokens: 4096,
  },
  {
    id: 'gemini-pro-vision',
    name: 'Gemini Pro Vision',
    provider: 'google',
    supportsVision: true,
    maxTokens: 2048,
  },
  {
    id: 'gemini-pro',
    name: 'Gemini Pro',
    provider: 'google',
    supportsVision: false,
    maxTokens: 2048,
  },
];
