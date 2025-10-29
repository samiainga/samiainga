# AI Chat Assistant

A powerful, ChatGPT-like AI chatbot application built with Next.js, TypeScript, and Tailwind CSS. This application provides a clean, modern interface for conversing with AI language models.

## Features

- 🤖 **Multiple AI Providers**: Support for OpenAI (GPT-4, GPT-3.5) and Anthropic (Claude)
- 💬 **Real-time Chat**: Smooth, responsive chat interface
- 📝 **Markdown Support**: Full markdown rendering with syntax highlighting for code blocks
- 💾 **Conversation Management**: Create, view, and delete multiple conversations
- 🎨 **Modern UI**: Clean, dark-themed interface inspired by ChatGPT
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- ⌨️ **Keyboard Shortcuts**: Press Enter to send, Shift+Enter for new lines
- 🔒 **Privacy-Focused**: All conversations stored locally in your browser

## Getting Started

### Prerequisites

- Node.js 18+ installed
- An API key from either:
  - [OpenAI](https://platform.openai.com/api-keys) (recommended: GPT-4o-mini)
  - [Anthropic](https://console.anthropic.com/) (Claude)

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd ai-chatbot
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure your API key:**
   
   Create a `.env.local` file in the project root:
   ```bash
   cp .env.local.example .env.local
   ```

   Edit `.env.local` and add your API key:

   **For OpenAI:**
   ```env
   OPENAI_API_KEY=your-openai-api-key-here
   API_PROVIDER=openai
   OPENAI_MODEL=gpt-4o-mini
   ```

   **For Anthropic (Claude):**
   ```env
   ANTHROPIC_API_KEY=your-anthropic-api-key-here
   API_PROVIDER=anthropic
   ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Starting a Conversation

1. Click "New Chat" in the sidebar or start typing in the input box
2. Type your message and press Enter (or click the send button)
3. The AI will respond to your message
4. Continue the conversation naturally

### Managing Conversations

- **New Chat**: Click the "New Chat" button in the sidebar
- **Switch Conversations**: Click on any conversation in the sidebar
- **Delete Conversation**: Hover over a conversation and click the trash icon
- **Toggle Sidebar**: Click the menu icon in the header

### Keyboard Shortcuts

- `Enter`: Send message
- `Shift + Enter`: New line in message

## Configuration Options

You can customize the AI behavior by editing `.env.local`:

```env
# Model Selection
OPENAI_MODEL=gpt-4o-mini          # or gpt-4o, gpt-4-turbo
ANTHROPIC_MODEL=claude-3-5-sonnet-20241022  # or claude-3-opus-20240229

# Response Parameters
MAX_TOKENS=4096                    # Maximum response length
TEMPERATURE=0.7                    # Creativity (0.0-2.0, higher = more creative)
```

## Available Models

### OpenAI Models
- `gpt-4o` - Most capable, best for complex tasks
- `gpt-4o-mini` - Fast and efficient, great for most tasks (recommended)
- `gpt-4-turbo` - Previous generation, still very capable
- `gpt-3.5-turbo` - Fastest and most economical

### Anthropic Models
- `claude-3-5-sonnet-20241022` - Latest and most capable (recommended)
- `claude-3-opus-20240229` - Most powerful for complex tasks
- `claude-3-sonnet-20240229` - Balanced performance

## Building for Production

```bash
npm run build
npm start
```

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Markdown**: react-markdown with remark-gfm
- **Code Highlighting**: react-syntax-highlighter
- **AI APIs**: OpenAI & Anthropic

## Project Structure

```
ai-chatbot/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # API endpoint for chat
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main chat page
│   └── globals.css               # Global styles
├── components/
│   ├── ChatMessage.tsx           # Message display component
│   ├── ChatInput.tsx             # Message input component
│   └── Sidebar.tsx               # Conversation sidebar
├── .env.local.example            # Environment variables template
└── README.md                     # This file
```

## Features in Detail

### Markdown Rendering
The chatbot supports full markdown syntax including:
- **Bold**, *italic*, and `inline code`
- Code blocks with syntax highlighting
- Lists (ordered and unordered)
- Tables
- Blockquotes
- Links
- Headings

### Code Syntax Highlighting
Code blocks are automatically highlighted with support for 100+ programming languages including:
- JavaScript/TypeScript
- Python
- Java
- C/C++
- Go
- Rust
- And many more...

### Conversation Management
- Conversations are stored in browser memory
- Each conversation gets a title from the first message
- Easy switching between multiple conversations
- Delete conversations you no longer need

## Troubleshooting

### "API key not configured" error
- Make sure you created `.env.local` file
- Verify your API key is correct
- Restart the development server after adding the key

### API errors
- Check your API key is valid and has credits
- Verify you're using the correct API provider setting
- Check the browser console for detailed error messages

### Build errors
- Run `npm install` to ensure all dependencies are installed
- Delete `.next` folder and rebuild: `rm -rf .next && npm run build`

## License

This project is for personal use only. Please ensure you comply with the terms of service of your chosen AI provider (OpenAI or Anthropic).

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the API provider's documentation
3. Ensure your API key has sufficient credits

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Powered by [OpenAI](https://openai.com/) and [Anthropic](https://anthropic.com/)
