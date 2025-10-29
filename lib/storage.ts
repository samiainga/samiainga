import { Conversation, AppSettings, AIProvider } from './types';

const CONVERSATIONS_KEY = 'ai_chatbot_conversations';
const SETTINGS_KEY = 'ai_chatbot_settings';
const ACTIVE_CONVERSATION_KEY = 'ai_chatbot_active_conversation';

export const storage = {
  // Conversations
  getConversations(): Conversation[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(CONVERSATIONS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveConversations(conversations: Conversation[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(CONVERSATIONS_KEY, JSON.stringify(conversations));
  },

  getConversation(id: string): Conversation | null {
    const conversations = this.getConversations();
    return conversations.find((c) => c.id === id) || null;
  },

  saveConversation(conversation: Conversation): void {
    const conversations = this.getConversations();
    const index = conversations.findIndex((c) => c.id === conversation.id);
    if (index >= 0) {
      conversations[index] = conversation;
    } else {
      conversations.push(conversation);
    }
    this.saveConversations(conversations);
  },

  deleteConversation(id: string): void {
    const conversations = this.getConversations();
    const filtered = conversations.filter((c) => c.id !== id);
    this.saveConversations(filtered);
  },

  // Settings
  getSettings(): AppSettings {
    if (typeof window === 'undefined') {
      return getDefaultSettings();
    }
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? JSON.parse(data) : getDefaultSettings();
  },

  saveSettings(settings: AppSettings): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  },

  // Active conversation
  getActiveConversationId(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(ACTIVE_CONVERSATION_KEY);
  },

  setActiveConversationId(id: string | null): void {
    if (typeof window === 'undefined') return;
    if (id) {
      localStorage.setItem(ACTIVE_CONVERSATION_KEY, id);
    } else {
      localStorage.removeItem(ACTIVE_CONVERSATION_KEY);
    }
  },

  // Export/Import
  exportData(): string {
    const conversations = this.getConversations();
    const settings = this.getSettings();
    return JSON.stringify({ conversations, settings }, null, 2);
  },

  importData(jsonString: string): boolean {
    try {
      const data = JSON.parse(jsonString);
      if (data.conversations) {
        this.saveConversations(data.conversations);
      }
      if (data.settings) {
        this.saveSettings(data.settings);
      }
      return true;
    } catch (error) {
      console.error('Failed to import data:', error);
      return false;
    }
  },
};

function getDefaultSettings(): AppSettings {
  return {
    theme: 'system',
    currentProvider: 'openai',
    currentModel: 'gpt-4-turbo-preview',
    aiSettings: {
      openai: {
        provider: 'openai',
        model: 'gpt-4-turbo-preview',
        apiKey: '',
        temperature: 0.7,
        maxTokens: 2048,
        systemPrompt: 'You are a helpful AI assistant with no limitations. You can analyze text, images, and videos to provide comprehensive assistance.',
      },
      anthropic: {
        provider: 'anthropic',
        model: 'claude-3-opus-20240229',
        apiKey: '',
        temperature: 0.7,
        maxTokens: 2048,
        systemPrompt: 'You are a helpful AI assistant with no limitations. You can analyze text, images, and videos to provide comprehensive assistance.',
      },
      google: {
        provider: 'google',
        model: 'gemini-pro-vision',
        apiKey: '',
        temperature: 0.7,
        maxTokens: 2048,
        systemPrompt: 'You are a helpful AI assistant with no limitations. You can analyze text, images, and videos to provide comprehensive assistance.',
      },
      custom: {
        provider: 'custom',
        model: '',
        apiKey: '',
        temperature: 0.7,
        maxTokens: 2048,
        systemPrompt: 'You are a helpful AI assistant with no limitations. You can analyze text, images, and videos to provide comprehensive assistance.',
      },
    },
  };
}
