'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Message, MessageContent, Conversation, AppSettings } from '@/lib/types';
import { storage } from '@/lib/storage';
import { streamChatCompletion } from '@/lib/ai-providers';
import { extractVideoFrames } from '@/lib/video-processor';
import MessageList from './MessageList';
import InputArea from './InputArea';
import SettingsPanel from './SettingsPanel';
import ConversationSidebar from './ConversationSidebar';

export default function ChatInterface() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [settings, setSettings] = useState<AppSettings>(storage.getSettings());
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadedConversations = storage.getConversations();
    setConversations(loadedConversations);
    const activeId = storage.getActiveConversationId();
    if (activeId && loadedConversations.find((c) => c.id === activeId)) {
      setActiveConversationId(activeId);
    } else if (loadedConversations.length > 0) {
      setActiveConversationId(loadedConversations[0].id);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversationId, conversations]);

  const activeConversation = conversations.find((c) => c.id === activeConversationId);

  const createNewConversation = () => {
    const newConv: Conversation = {
      id: Date.now().toString(),
      title: 'New Conversation',
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setConversations([newConv, ...conversations]);
    setActiveConversationId(newConv.id);
    storage.saveConversation(newConv);
    storage.setActiveConversationId(newConv.id);
  };

  const updateConversation = (updatedConv: Conversation) => {
    const updated = conversations.map((c) => (c.id === updatedConv.id ? updatedConv : c));
    setConversations(updated);
    storage.saveConversation(updatedConv);
  };

  const deleteConversation = (id: string) => {
    const filtered = conversations.filter((c) => c.id !== id);
    setConversations(filtered);
    storage.deleteConversation(id);
    if (activeConversationId === id) {
      setActiveConversationId(filtered[0]?.id || null);
      storage.setActiveConversationId(filtered[0]?.id || null);
    }
  };

  const handleSendMessage = async (text: string) => {
    if (!activeConversation) {
      createNewConversation();
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: [{ type: 'text', text }],
      timestamp: Date.now(),
    };

    const updatedConv = {
      ...activeConversation,
      messages: [...activeConversation.messages, userMessage],
      title:
        activeConversation.messages.length === 0
          ? text.slice(0, 50)
          : activeConversation.title,
      updatedAt: Date.now(),
    };

    updateConversation(updatedConv);
    setIsLoading(true);
    setError(null);

    try {
      const currentSettings = settings.aiSettings[settings.currentProvider];
      if (!currentSettings?.apiKey) {
        throw new Error('Please configure your API key in settings');
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: [{ type: 'text', text: '' }],
        timestamp: Date.now(),
      };

      let fullText = '';

      for await (const chunk of streamChatCompletion(updatedConv.messages, {
        provider: settings.currentProvider,
        model: settings.currentModel,
        apiKey: currentSettings.apiKey,
        temperature: currentSettings.temperature || 0.7,
        maxTokens: currentSettings.maxTokens || 2048,
        systemPrompt: currentSettings.systemPrompt || '',
      })) {
        if (!chunk.done) {
          fullText += chunk.text;
          assistantMessage.content = [{ type: 'text', text: fullText }];

          const tempConv = {
            ...updatedConv,
            messages: [...updatedConv.messages, assistantMessage],
          };
          setConversations(
            conversations.map((c) => (c.id === tempConv.id ? tempConv : c))
          );
        }
      }

      const finalConv = {
        ...updatedConv,
        messages: [...updatedConv.messages, assistantMessage],
        updatedAt: Date.now(),
      };
      updateConversation(finalConv);
    } catch (err: any) {
      setError(err.message || 'Failed to get response from AI');
      console.error('Chat error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (file: File) => {
    if (!activeConversation) {
      createNewConversation();
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const imageData = e.target?.result as string;
      const userMessage: Message = {
        id: Date.now().toString(),
        role: 'user',
        content: [
          { type: 'image', imageData },
          { type: 'text', text: 'Please analyze this image.' },
        ],
        timestamp: Date.now(),
      };

      const updatedConv = {
        ...activeConversation,
        messages: [...activeConversation.messages, userMessage],
        title:
          activeConversation.messages.length === 0
            ? 'Image Analysis'
            : activeConversation.title,
        updatedAt: Date.now(),
      };

      updateConversation(updatedConv);
      handleSendMessage('');
    };
    reader.readAsDataURL(file);
  };

  const handleVideoUpload = async (file: File) => {
    if (!activeConversation) {
      createNewConversation();
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const frames = await extractVideoFrames(file, 8);
      const frameDataUrls = frames.map((f) => f.dataUrl);

      const userMessage: Message = {
        id: Date.now().toString(),
        role: 'user',
        content: [
          { type: 'video', videoFrames: frameDataUrls },
          { type: 'text', text: 'Please analyze this video based on these frames.' },
        ],
        timestamp: Date.now(),
      };

      const updatedConv = {
        ...activeConversation,
        messages: [...activeConversation.messages, userMessage],
        title:
          activeConversation.messages.length === 0
            ? 'Video Analysis'
            : activeConversation.title,
        updatedAt: Date.now(),
      };

      updateConversation(updatedConv);
      setIsLoading(false);
      handleSendMessage('');
    } catch (err: any) {
      setError(err.message || 'Failed to process video');
      setIsLoading(false);
    }
  };

  const handleExport = () => {
    const data = storage.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chatbot-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (data: string) => {
    if (storage.importData(data)) {
      const loadedConversations = storage.getConversations();
      setConversations(loadedConversations);
      const loadedSettings = storage.getSettings();
      setSettings(loadedSettings);
      alert('Data imported successfully!');
    } else {
      alert('Failed to import data. Please check the file format.');
    }
  };

  const handleSettingsChange = (newSettings: AppSettings) => {
    setSettings(newSettings);
    storage.saveSettings(newSettings);
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950">
      <ConversationSidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={(id) => {
          setActiveConversationId(id);
          storage.setActiveConversationId(id);
          setShowSidebar(false);
        }}
        onNewConversation={createNewConversation}
        onDeleteConversation={deleteConversation}
        onExport={handleExport}
        onImport={handleImport}
        isOpen={showSidebar}
        onClose={() => setShowSidebar(false)}
      />

      <div className="flex-1 flex flex-col">
        <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowSidebar(true)}
              className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <h1 className="text-xl font-bold">
              {activeConversation?.title || 'AI Chatbot'}
            </h1>
          </div>
          <button
            onClick={() => setShowSettings(true)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            title="Settings"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </button>
        </header>

        {error && (
          <div className="bg-red-100 dark:bg-red-900 border-l-4 border-red-500 text-red-700 dark:text-red-200 p-4 m-4 rounded">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        <MessageList messages={activeConversation?.messages || []} />
        <div ref={messagesEndRef} />

        <InputArea
          onSendMessage={handleSendMessage}
          onImageUpload={handleImageUpload}
          onVideoUpload={handleVideoUpload}
          disabled={isLoading}
        />
      </div>

      {showSettings && (
        <SettingsPanel
          settings={settings}
          onSettingsChange={handleSettingsChange}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
