# AI Chat Assistant - Complete Setup Guide

## 🚀 Quick Start (5 Minutes)

### Step 1: Get Your API Key

Choose one of these providers:

#### Option A: OpenAI (Recommended for beginners)
1. Go to https://platform.openai.com/api-keys
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key (starts with `sk-...`)
5. Add credits to your account at https://platform.openai.com/settings/organization/billing

#### Option B: Anthropic (Claude)
1. Go to https://console.anthropic.com/
2. Sign up or log in
3. Navigate to API Keys
4. Click "Create Key"
5. Copy the key

### Step 2: Configure the Application

1. **Copy the example environment file:**
   ```bash
   cd ai-chatbot
   cp .env.local.example .env.local
   ```

2. **Edit `.env.local` with your favorite text editor:**
   ```bash
   nano .env.local
   # or
   vim .env.local
   # or
   code .env.local
   ```

3. **Add your API key:**

   **For OpenAI:**
   ```env
   OPENAI_API_KEY=sk-your-actual-key-here
   API_PROVIDER=openai
   OPENAI_MODEL=gpt-4o-mini
   MAX_TOKENS=4096
   TEMPERATURE=0.7
   ```

   **For Anthropic:**
   ```env
   ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
   API_PROVIDER=anthropic
   ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
   MAX_TOKENS=4096
   TEMPERATURE=0.7
   ```

4. **Save the file** (Ctrl+X, then Y, then Enter in nano)

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Run the Application

```bash
npm run dev
```

### Step 5: Open in Browser

Open your browser and go to: **http://localhost:3000**

🎉 **You're ready to chat!**

---

## 📖 Detailed Configuration

### Understanding the Settings

#### API_PROVIDER
- `openai` - Use OpenAI's GPT models
- `anthropic` - Use Anthropic's Claude models

#### Model Selection

**OpenAI Models:**
- `gpt-4o` - Most capable, best for complex reasoning ($2.50/$10 per 1M tokens)
- `gpt-4o-mini` - **Recommended** - Fast, efficient, great quality ($0.15/$0.60 per 1M tokens)
- `gpt-4-turbo` - Previous generation, still excellent ($10/$30 per 1M tokens)
- `gpt-3.5-turbo` - Fastest and cheapest ($0.50/$1.50 per 1M tokens)

**Anthropic Models:**
- `claude-3-5-sonnet-20241022` - **Recommended** - Latest, most capable ($3/$15 per 1M tokens)
- `claude-3-opus-20240229` - Most powerful for complex tasks ($15/$75 per 1M tokens)
- `claude-3-sonnet-20240229` - Balanced performance ($3/$15 per 1M tokens)

#### MAX_TOKENS
- Controls the maximum length of AI responses
- Range: 1-4096 (or higher for some models)
- Higher = longer responses but more expensive
- Recommended: 4096

#### TEMPERATURE
- Controls creativity/randomness of responses
- Range: 0.0-2.0
- 0.0 = Very focused and deterministic
- 0.7 = Balanced (recommended)
- 1.0+ = More creative and varied

### Example Configurations

#### Budget-Friendly Setup (OpenAI)
```env
OPENAI_API_KEY=your-key-here
API_PROVIDER=openai
OPENAI_MODEL=gpt-4o-mini
MAX_TOKENS=2048
TEMPERATURE=0.7
```

#### Maximum Quality Setup (Anthropic)
```env
ANTHROPIC_API_KEY=your-key-here
API_PROVIDER=anthropic
ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
MAX_TOKENS=4096
TEMPERATURE=0.7
```

#### Creative Writing Setup
```env
OPENAI_API_KEY=your-key-here
API_PROVIDER=openai
OPENAI_MODEL=gpt-4o
MAX_TOKENS=4096
TEMPERATURE=1.2
```

---

## 🛠️ Troubleshooting

### Problem: "API key not configured" message

**Solution:**
1. Make sure `.env.local` file exists in the `ai-chatbot` directory
2. Check that your API key is correctly pasted (no extra spaces)
3. Restart the development server:
   ```bash
   # Press Ctrl+C to stop the server
   npm run dev
   ```

### Problem: "Failed to get response" error

**Possible causes and solutions:**

1. **Invalid API Key**
   - Double-check your API key is correct
   - Make sure you copied the entire key
   - Verify the key hasn't been revoked

2. **No Credits/Quota**
   - OpenAI: Check https://platform.openai.com/settings/organization/billing
   - Anthropic: Check your account balance
   - Add credits if needed

3. **Wrong API Provider**
   - If using OpenAI key, make sure `API_PROVIDER=openai`
   - If using Anthropic key, make sure `API_PROVIDER=anthropic`

4. **Network Issues**
   - Check your internet connection
   - Try again in a few moments
   - Check if the API service is down (status.openai.com or status.anthropic.com)

### Problem: Build errors

**Solution:**
```bash
# Delete build cache and node_modules
rm -rf .next node_modules package-lock.json

# Reinstall dependencies
npm install

# Try building again
npm run build
```

### Problem: Port 3000 already in use

**Solution:**
```bash
# Use a different port
PORT=3001 npm run dev

# Or kill the process using port 3000
lsof -ti:3000 | xargs kill -9
```

---

## 💡 Usage Tips

### Getting the Best Responses

1. **Be Specific**: Instead of "help me code", try "write a Python function to sort a list of dictionaries by a specific key"

2. **Provide Context**: Give the AI relevant background information

3. **Use Follow-ups**: Build on previous messages in the conversation

4. **Request Formats**: Ask for specific formats like "explain in bullet points" or "provide a code example"

### Example Prompts

**For Coding:**
- "Write a React component that displays a list of users with pagination"
- "Explain the difference between async/await and promises in JavaScript"
- "Debug this Python code: [paste code]"

**For Writing:**
- "Write a professional email to request a meeting"
- "Summarize this article in 3 bullet points: [paste text]"
- "Improve this paragraph: [paste text]"

**For Learning:**
- "Explain quantum computing like I'm 10 years old"
- "What are the key differences between SQL and NoSQL databases?"
- "Teach me the basics of machine learning"

**For Brainstorming:**
- "Give me 10 creative names for a fitness app"
- "What are some unique features I could add to a todo list app?"
- "Help me plan a 7-day trip to Japan"

---

## 🔒 Security & Privacy

### Your Data
- All conversations are stored **locally in your browser**
- Nothing is saved to any external database
- Conversations are lost when you clear browser data

### API Keys
- Never share your API keys
- Never commit `.env.local` to version control (it's in .gitignore)
- Rotate keys regularly for security
- Monitor your API usage on the provider's dashboard

### Best Practices
1. Use separate API keys for different projects
2. Set spending limits on your API account
3. Don't paste sensitive information into the chat
4. Review your API usage regularly

---

## 📊 Cost Management

### Monitoring Usage

**OpenAI:**
- Dashboard: https://platform.openai.com/usage
- Set monthly limits: https://platform.openai.com/settings/organization/limits

**Anthropic:**
- Dashboard: https://console.anthropic.com/settings/usage

### Reducing Costs

1. **Use cheaper models:**
   - OpenAI: Use `gpt-4o-mini` instead of `gpt-4o`
   - Anthropic: Use `claude-3-sonnet` instead of `claude-3-opus`

2. **Reduce MAX_TOKENS:**
   ```env
   MAX_TOKENS=2048  # Instead of 4096
   ```

3. **Shorter conversations:**
   - Start new chats more frequently
   - Each message includes the full conversation history

4. **Set spending limits:**
   - Configure hard limits in your API provider dashboard

### Estimated Costs (Approximate)

**Using gpt-4o-mini (recommended):**
- 100 messages: ~$0.10-0.50
- 1,000 messages: ~$1-5
- Very affordable for personal use

**Using gpt-4o:**
- 100 messages: ~$1-5
- 1,000 messages: ~$10-50
- Best for complex tasks

---

## 🚀 Production Deployment

### Building for Production

```bash
npm run build
npm start
```

### Deploying to Vercel (Free)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   cd ai-chatbot
   vercel
   ```

3. **Add Environment Variables:**
   - Go to your Vercel dashboard
   - Select your project
   - Go to Settings → Environment Variables
   - Add your API keys

### Deploying to Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Render
- AWS Amplify
- Your own server with Node.js

---

## 🎨 Customization

### Changing the Theme

Edit `app/globals.css` to customize colors:

```css
:root {
  --background: #0a0a0a;  /* Dark background */
  --foreground: #ededed;  /* Text color */
}
```

### Modifying the UI

- **Sidebar**: Edit `components/Sidebar.tsx`
- **Messages**: Edit `components/ChatMessage.tsx`
- **Input**: Edit `components/ChatInput.tsx`
- **Main Layout**: Edit `app/page.tsx`

### Adding Features

Some ideas for enhancements:
- Export conversations to PDF/Markdown
- Search within conversations
- Custom system prompts
- Voice input/output
- Image generation support
- File upload support

---

## 📚 Additional Resources

### Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [OpenAI API Reference](https://platform.openai.com/docs/api-reference)
- [Anthropic API Reference](https://docs.anthropic.com/claude/reference)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

### Community
- [OpenAI Community Forum](https://community.openai.com/)
- [Anthropic Discord](https://discord.gg/anthropic)
- [Next.js Discord](https://discord.gg/nextjs)

---

## ✅ Checklist

Before you start chatting, make sure:

- [ ] Node.js 18+ is installed
- [ ] You have an API key from OpenAI or Anthropic
- [ ] `.env.local` file is created with your API key
- [ ] Dependencies are installed (`npm install`)
- [ ] Development server is running (`npm run dev`)
- [ ] Browser is open at http://localhost:3000
- [ ] You've tested sending a message

---

## 🎉 You're All Set!

Enjoy your personal AI chat assistant! If you encounter any issues, refer to the troubleshooting section or check the main README.md file.

Happy chatting! 🤖💬
