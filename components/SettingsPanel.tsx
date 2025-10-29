'use client';

import React, { useState } from 'react';
import { AppSettings, AIProvider, AI_MODELS } from '@/lib/types';

interface SettingsPanelProps {
  settings: AppSettings;
  onSettingsChange: (settings: AppSettings) => void;
  onClose: () => void;
}

export default function SettingsPanel({
  settings,
  onSettingsChange,
  onClose,
}: SettingsPanelProps) {
  const [localSettings, setLocalSettings] = useState(settings);
  const currentProviderSettings = localSettings.aiSettings[localSettings.currentProvider];

  const handleProviderChange = (provider: AIProvider) => {
    setLocalSettings({
      ...localSettings,
      currentProvider: provider,
      currentModel: localSettings.aiSettings[provider]?.model || '',
    });
  };

  const handleModelChange = (model: string) => {
    setLocalSettings({
      ...localSettings,
      currentModel: model,
      aiSettings: {
        ...localSettings.aiSettings,
        [localSettings.currentProvider]: {
          ...currentProviderSettings,
          model,
        },
      },
    });
  };

  const handleApiKeyChange = (apiKey: string) => {
    setLocalSettings({
      ...localSettings,
      aiSettings: {
        ...localSettings.aiSettings,
        [localSettings.currentProvider]: {
          ...currentProviderSettings,
          apiKey,
        },
      },
    });
  };

  const handleTemperatureChange = (temperature: number) => {
    setLocalSettings({
      ...localSettings,
      aiSettings: {
        ...localSettings.aiSettings,
        [localSettings.currentProvider]: {
          ...currentProviderSettings,
          temperature,
        },
      },
    });
  };

  const handleMaxTokensChange = (maxTokens: number) => {
    setLocalSettings({
      ...localSettings,
      aiSettings: {
        ...localSettings.aiSettings,
        [localSettings.currentProvider]: {
          ...currentProviderSettings,
          maxTokens,
        },
      },
    });
  };

  const handleSystemPromptChange = (systemPrompt: string) => {
    setLocalSettings({
      ...localSettings,
      aiSettings: {
        ...localSettings.aiSettings,
        [localSettings.currentProvider]: {
          ...currentProviderSettings,
          systemPrompt,
        },
      },
    });
  };

  const handleSave = () => {
    onSettingsChange(localSettings);
    onClose();
  };

  const availableModels = AI_MODELS.filter(
    (model) => model.provider === localSettings.currentProvider
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 p-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">AI Provider</label>
            <select
              value={localSettings.currentProvider}
              onChange={(e) => handleProviderChange(e.target.value as AIProvider)}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="openai">OpenAI</option>
              <option value="anthropic">Anthropic (Claude)</option>
              <option value="google">Google (Gemini)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Model</label>
            <select
              value={localSettings.currentModel}
              onChange={(e) => handleModelChange(e.target.value)}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {availableModels.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.name} {model.supportsVision ? '(Vision)' : ''}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">API Key</label>
            <input
              type="password"
              value={currentProviderSettings?.apiKey || ''}
              onChange={(e) => handleApiKeyChange(e.target.value)}
              placeholder="Enter your API key"
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Your API key is stored locally in your browser
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Temperature: {currentProviderSettings?.temperature?.toFixed(1) || 0.7}
            </label>
            <input
              type="range"
              min="0"
              max="2"
              step="0.1"
              value={currentProviderSettings?.temperature || 0.7}
              onChange={(e) => handleTemperatureChange(parseFloat(e.target.value))}
              className="w-full"
            />
            <p className="text-xs text-gray-500 mt-1">
              Lower values make output more focused, higher values more creative
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Max Tokens</label>
            <input
              type="number"
              value={currentProviderSettings?.maxTokens || 2048}
              onChange={(e) => handleMaxTokensChange(parseInt(e.target.value))}
              min="100"
              max="8192"
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">System Prompt</label>
            <textarea
              value={currentProviderSettings?.systemPrompt || ''}
              onChange={(e) => handleSystemPromptChange(e.target.value)}
              rows={4}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="sticky bottom-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 p-4 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
