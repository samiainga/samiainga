import { AIProvider, AISettings, Message, MessageContent } from './types';

export interface StreamResponse {
  text: string;
  done: boolean;
}

export async function* streamChatCompletion(
  messages: Message[],
  settings: AISettings
): AsyncGenerator<StreamResponse> {
  const { provider, apiKey, model, temperature, maxTokens, systemPrompt } = settings;

  if (!apiKey) {
    throw new Error(`API key not configured for ${provider}`);
  }

  switch (provider) {
    case 'openai':
      yield* streamOpenAI(messages, apiKey, model, temperature, maxTokens, systemPrompt);
      break;
    case 'anthropic':
      yield* streamAnthropic(messages, apiKey, model, temperature, maxTokens, systemPrompt);
      break;
    case 'google':
      yield* streamGoogle(messages, apiKey, model, temperature, maxTokens, systemPrompt);
      break;
    default:
      throw new Error(`Unsupported provider: ${provider}`);
  }
}

async function* streamOpenAI(
  messages: Message[],
  apiKey: string,
  model: string,
  temperature: number,
  maxTokens: number,
  systemPrompt: string
): AsyncGenerator<StreamResponse> {
  const formattedMessages = [
    { role: 'system', content: systemPrompt },
    ...messages.map((msg) => ({
      role: msg.role,
      content: formatMessageContent(msg.content),
    })),
  ];

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: formattedMessages,
      temperature,
      max_tokens: maxTokens,
      stream: true,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'OpenAI API request failed');
  }

  const reader = response.body?.getReader();
  if (!reader) throw new Error('No response body');

  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const data = line.slice(6);
        if (data === '[DONE]') {
          yield { text: '', done: true };
          return;
        }

        try {
          const parsed = JSON.parse(data);
          const content = parsed.choices?.[0]?.delta?.content;
          if (content) {
            yield { text: content, done: false };
          }
        } catch (e) {
          // Skip invalid JSON
        }
      }
    }
  }

  yield { text: '', done: true };
}

async function* streamAnthropic(
  messages: Message[],
  apiKey: string,
  model: string,
  temperature: number,
  maxTokens: number,
  systemPrompt: string
): AsyncGenerator<StreamResponse> {
  const formattedMessages = messages.map((msg) => ({
    role: msg.role === 'assistant' ? 'assistant' : 'user',
    content: formatMessageContentAnthropic(msg.content),
  }));

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model,
      messages: formattedMessages,
      system: systemPrompt,
      temperature,
      max_tokens: maxTokens,
      stream: true,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'Anthropic API request failed');
  }

  const reader = response.body?.getReader();
  if (!reader) throw new Error('No response body');

  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const data = line.slice(6);

        try {
          const parsed = JSON.parse(data);
          if (parsed.type === 'content_block_delta') {
            const content = parsed.delta?.text;
            if (content) {
              yield { text: content, done: false };
            }
          } else if (parsed.type === 'message_stop') {
            yield { text: '', done: true };
            return;
          }
        } catch (e) {
          // Skip invalid JSON
        }
      }
    }
  }

  yield { text: '', done: true };
}

async function* streamGoogle(
  messages: Message[],
  apiKey: string,
  model: string,
  temperature: number,
  maxTokens: number,
  systemPrompt: string
): AsyncGenerator<StreamResponse> {
  const formattedMessages = [
    { role: 'user', parts: [{ text: systemPrompt }] },
    { role: 'model', parts: [{ text: 'Understood. I will assist you accordingly.' }] },
    ...messages.map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: formatMessageContentGoogle(msg.content),
    })),
  ];

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: formattedMessages,
        generationConfig: {
          temperature,
          maxOutputTokens: maxTokens,
        },
      }),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'Google API request failed');
  }

  const reader = response.body?.getReader();
  if (!reader) throw new Error('No response body');

  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      if (line.trim()) {
        try {
          const parsed = JSON.parse(line);
          const content = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
          if (content) {
            yield { text: content, done: false };
          }
        } catch (e) {
          // Skip invalid JSON
        }
      }
    }
  }

  yield { text: '', done: true };
}

function formatMessageContent(content: MessageContent[]): any {
  if (content.length === 1 && content[0].type === 'text') {
    return content[0].text || '';
  }

  return content.map((item) => {
    if (item.type === 'text') {
      return { type: 'text', text: item.text };
    } else if (item.type === 'image') {
      return {
        type: 'image_url',
        image_url: {
          url: item.imageData || item.imageUrl,
        },
      };
    }
    return null;
  }).filter(Boolean);
}

function formatMessageContentAnthropic(content: MessageContent[]): any {
  return content.map((item) => {
    if (item.type === 'text') {
      return { type: 'text', text: item.text };
    } else if (item.type === 'image' && item.imageData) {
      const base64Data = item.imageData.split(',')[1];
      const mediaType = item.imageData.split(';')[0].split(':')[1];
      return {
        type: 'image',
        source: {
          type: 'base64',
          media_type: mediaType,
          data: base64Data,
        },
      };
    }
    return null;
  }).filter(Boolean);
}

function formatMessageContentGoogle(content: MessageContent[]): any {
  return content.map((item) => {
    if (item.type === 'text') {
      return { text: item.text };
    } else if (item.type === 'image' && item.imageData) {
      const base64Data = item.imageData.split(',')[1];
      const mimeType = item.imageData.split(';')[0].split(':')[1];
      return {
        inline_data: {
          mime_type: mimeType,
          data: base64Data,
        },
      };
    }
    return null;
  }).filter(Boolean);
}
