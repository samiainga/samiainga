'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Message } from '@/lib/types';

interface MessageListProps {
  messages: Message[];
}

export default function MessageList({ messages }: MessageListProps) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.length === 0 ? (
        <div className="flex items-center justify-center h-full text-gray-500">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">AI Chatbot</h2>
            <p>Start a conversation by typing a message below</p>
            <p className="text-sm mt-2">Supports text, images, and video analysis</p>
          </div>
        </div>
      ) : (
        messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-4 ${
                message.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
              }`}
            >
              {message.content.map((content, idx) => (
                <div key={idx} className="mb-2 last:mb-0">
                  {content.type === 'text' && content.text && (
                    <div className="markdown-content">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          code({ node, inline, className, children, ...props }: any) {
                            const match = /language-(\w+)/.exec(className || '');
                            return !inline && match ? (
                              <SyntaxHighlighter
                                style={vscDarkPlus}
                                language={match[1]}
                                PreTag="div"
                                {...props}
                              >
                                {String(children).replace(/\n$/, '')}
                              </SyntaxHighlighter>
                            ) : (
                              <code className={className} {...props}>
                                {children}
                              </code>
                            );
                          },
                        }}
                      >
                        {content.text}
                      </ReactMarkdown>
                    </div>
                  )}
                  {content.type === 'image' && (content.imageUrl || content.imageData) && (
                    <img
                      src={content.imageData || content.imageUrl}
                      alt="Uploaded"
                      className="max-w-full rounded-lg mt-2"
                    />
                  )}
                  {content.type === 'video' && content.videoFrames && (
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {content.videoFrames.slice(0, 4).map((frame, frameIdx) => (
                        <img
                          key={frameIdx}
                          src={frame}
                          alt={`Frame ${frameIdx + 1}`}
                          className="w-full rounded-lg"
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="text-xs opacity-70 mt-2">
                {new Date(message.timestamp).toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
