# AI Chat Assistant - Quick Reference Card

## 🚀 Quick Start Commands

```bash
# Navigate to project
cd ai-chatbot

# Install dependencies
npm install

# Run setup wizard (interactive)
./setup.sh

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🔑 Environment Variables

### OpenAI Setup
```env
OPENAI_API_KEY=sk-...
API_PROVIDER=openai
OPENAI_MODEL=gpt-4o-mini
MAX_TOKENS=4096
TEMPERATURE=0.7
```

### Anthropic Setup
```env
ANTHROPIC_API_KEY=sk-ant-...
API_PROVIDER=anthropic
ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
MAX_TOKENS=4096
TEMPERATURE=0.7
```

## 🎯 Available Models

### OpenAI Models
| Model | Best For | Cost (per 1M tokens) |
|-------|----------|---------------------|
| `gpt-4o-mini` | ⭐ General use | $0.15 / $0.60 |
| `gpt-4o` | Complex tasks | $2.50 / $10.00 |
| `gpt-4-turbo` | Previous gen | $10.00 / $30.00 |
| `gpt-3.5-turbo` | Speed | $0.50 / $1.50 |

### Anthropic Models
| Model | Best For | Cost (per 1M tokens) |
|-------|----------|---------------------|
| `claude-3-5-sonnet-20241022` | ⭐ Latest | $3.00 / $15.00 |
| `claude-3-opus-20240229` | Most powerful | $15.00 / $75.00 |
| `claude-3-sonnet-20240229` | Balanced | $3.00 / $15.00 |

⭐ = Recommended

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Enter` | Send message |
| `Shift + Enter` | New line |
| `Ctrl + C` | Stop server |

## 📁 Project Structure

```
ai-chatbot/
├── app/
│   ├── api/chat/route.ts    # Chat API endpoint
│   ├── page.tsx             # Main chat page
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/
│   ├── ChatMessage.tsx      # Message component
│   ├── ChatInput.tsx        # Input component
│   └── Sidebar.tsx          # Sidebar component
├── .env.local               # Your API keys (create this)
├── .env.local.example       # Template
├── package.json             # Dependencies
└── README.md                # Documentation
```

## 🔧 Configuration Parameters

| Parameter | Values | Description |
|-----------|--------|-------------|
| `API_PROVIDER` | `openai`, `anthropic` | AI provider |
| `MAX_TOKENS` | 1-8192+ | Max response length |
| `TEMPERATURE` | 0.0-2.0 | Creativity level |

### Temperature Guide
- `0.0-0.3`: Focused, deterministic
- `0.4-0.7`: Balanced (recommended)
- `0.8-1.2`: Creative
- `1.3-2.0`: Very creative

## 🐛 Common Issues & Fixes

### "API key not configured"
```bash
# Create .env.local file
cp .env.local.example .env.local
# Edit and add your API key
nano .env.local
# Restart server
npm run dev
```

### "Port 3000 already in use"
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
# Or use different port
PORT=3001 npm run dev
```

### Build errors
```bash
# Clean and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### API errors
1. Check API key is correct
2. Verify you have credits
3. Check API_PROVIDER matches your key
4. Review browser console for details

## 📊 Cost Estimation

### Using gpt-4o-mini (Recommended)
- 10 messages: ~$0.01-0.05
- 100 messages: ~$0.10-0.50
- 1,000 messages: ~$1-5

### Using gpt-4o
- 10 messages: ~$0.10-0.50
- 100 messages: ~$1-5
- 1,000 messages: ~$10-50

*Estimates vary based on message length*

## 🔗 Important Links

### Get API Keys
- OpenAI: https://platform.openai.com/api-keys
- Anthropic: https://console.anthropic.com/

### Monitor Usage
- OpenAI: https://platform.openai.com/usage
- Anthropic: https://console.anthropic.com/settings/usage

### Documentation
- OpenAI API: https://platform.openai.com/docs
- Anthropic API: https://docs.anthropic.com/
- Next.js: https://nextjs.org/docs

## 💡 Pro Tips

### Better Prompts
✅ Be specific and detailed
✅ Provide context and examples
✅ Break complex tasks into steps
✅ Use follow-up questions
❌ Don't be vague or too brief

### Save Money
✅ Use gpt-4o-mini for most tasks
✅ Start new chats frequently
✅ Set MAX_TOKENS lower (2048)
✅ Monitor your usage regularly
❌ Don't use gpt-4o for simple tasks

### Organize Conversations
✅ Start new chat for new topics
✅ Delete old conversations
✅ Use descriptive first messages
✅ Keep conversations focused
❌ Don't mix unrelated topics

## 🎨 UI Features

### Sidebar
- **New Chat**: Create new conversation
- **Select Chat**: Click to switch
- **Delete Chat**: Hover and click trash icon
- **Toggle**: Click menu icon in header

### Messages
- **User**: Blue avatar, your messages
- **AI**: Gray avatar, AI responses
- **Markdown**: Full markdown support
- **Code**: Syntax highlighted code blocks

### Input
- **Type**: Multi-line text area
- **Send**: Click button or press Enter
- **New Line**: Shift + Enter
- **Auto-resize**: Grows as you type

## 📱 Browser Support

✅ Chrome/Edge (recommended)
✅ Firefox
✅ Safari
✅ Opera
✅ Brave

## 🔒 Security Checklist

- [ ] API key in .env.local (not committed)
- [ ] .env.local in .gitignore
- [ ] Spending limits set on API account
- [ ] Regular usage monitoring
- [ ] No sensitive data in chats

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Overview and quick start |
| `SETUP_GUIDE.md` | Detailed setup instructions |
| `FEATURES.md` | Complete feature list |
| `QUICK_REFERENCE.md` | This file - quick reference |

## 🆘 Getting Help

1. Check `SETUP_GUIDE.md` troubleshooting section
2. Review browser console for errors
3. Verify API key and credits
4. Check API provider status pages
5. Review documentation links above

## ✅ Pre-Launch Checklist

Before first use:
- [ ] Node.js 18+ installed
- [ ] Project dependencies installed
- [ ] .env.local created with API key
- [ ] API provider has credits
- [ ] Development server running
- [ ] Browser open to localhost:3000
- [ ] Test message sent successfully

## 🎉 You're Ready!

Open http://localhost:3000 and start chatting!

---

**Need more details?** See README.md or SETUP_GUIDE.md
**Want to learn more?** See FEATURES.md
