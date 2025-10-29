# 🚀 Get Started in 3 Steps

Welcome to your personal AI Chat Assistant! This guide will get you up and running in just a few minutes.

---

## Step 1: Get an API Key (2 minutes)

You need an API key from either OpenAI or Anthropic to power the AI.

### Option A: OpenAI (Recommended for Beginners)

1. **Visit**: https://platform.openai.com/api-keys
2. **Sign up** or log in
3. **Click** "Create new secret key"
4. **Copy** the key (starts with `sk-...`)
5. **Add credits**: https://platform.openai.com/settings/organization/billing
   - Minimum: $5 (lasts a long time for personal use)

**Recommended Model**: `gpt-4o-mini` (fast, affordable, high quality)

### Option B: Anthropic (Claude)

1. **Visit**: https://console.anthropic.com/
2. **Sign up** or log in
3. **Navigate** to API Keys
4. **Click** "Create Key"
5. **Copy** the key (starts with `sk-ant-...`)

**Recommended Model**: `claude-3-5-sonnet-20241022` (latest, most capable)

---

## Step 2: Configure Your App (1 minute)

### Quick Setup (Automated)

```bash
cd ai-chatbot
./setup.sh
```

The setup wizard will guide you through configuration!

### Manual Setup

1. **Copy the example file**:
   ```bash
   cd ai-chatbot
   cp .env.local.example .env.local
   ```

2. **Edit `.env.local`**:
   ```bash
   nano .env.local
   ```

3. **For OpenAI, paste this** (replace with your key):
   ```env
   OPENAI_API_KEY=sk-your-actual-key-here
   API_PROVIDER=openai
   OPENAI_MODEL=gpt-4o-mini
   MAX_TOKENS=4096
   TEMPERATURE=0.7
   ```

   **For Anthropic, paste this** (replace with your key):
   ```env
   ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
   API_PROVIDER=anthropic
   ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
   MAX_TOKENS=4096
   TEMPERATURE=0.7
   ```

4. **Save** (Ctrl+X, then Y, then Enter)

---

## Step 3: Run the App (1 minute)

```bash
# Install dependencies (first time only)
npm install

# Start the development server
npm run dev
```

**Open your browser**: http://localhost:3000

🎉 **You're ready to chat!**

---

## 💬 Your First Conversation

1. **Type a message** in the input box at the bottom
2. **Press Enter** to send (or click the send button)
3. **Wait** for the AI to respond (usually 1-3 seconds)
4. **Continue** the conversation naturally!

### Try These Example Prompts:

- "Explain how React hooks work"
- "Write a Python function to calculate fibonacci numbers"
- "Help me write a professional email"
- "What are the best practices for web security?"

---

## 🎯 Quick Tips

### Keyboard Shortcuts
- **Enter**: Send message
- **Shift + Enter**: New line in message

### Managing Conversations
- **New Chat**: Click "New Chat" in sidebar
- **Switch Chats**: Click any conversation in sidebar
- **Delete Chat**: Hover over conversation, click trash icon
- **Toggle Sidebar**: Click menu icon (☰) in header

### Getting Better Responses
- ✅ Be specific and detailed
- ✅ Provide context and examples
- ✅ Ask follow-up questions
- ✅ Break complex tasks into steps

---

## 🆘 Troubleshooting

### "API key not configured" Error

**Fix**:
1. Make sure `.env.local` file exists
2. Check your API key is correct (no extra spaces)
3. Restart the server: Press `Ctrl+C`, then run `npm run dev` again

### "Failed to get response" Error

**Possible causes**:
- ❌ Invalid API key → Double-check your key
- ❌ No credits → Add credits to your account
- ❌ Wrong provider → Make sure `API_PROVIDER` matches your key type
- ❌ Network issue → Check your internet connection

### Port 3000 Already in Use

**Fix**:
```bash
# Use a different port
PORT=3001 npm run dev
```

### Still Having Issues?

Check the detailed **SETUP_GUIDE.md** for more troubleshooting steps.

---

## 📚 Learn More

Once you're up and running, explore these guides:

- **README.md** - Overview and features
- **SETUP_GUIDE.md** - Detailed setup and configuration
- **FEATURES.md** - Complete feature list and capabilities
- **QUICK_REFERENCE.md** - Quick reference card

---

## 💰 Cost Information

### How Much Does It Cost?

**Using gpt-4o-mini (Recommended)**:
- 10 messages: ~$0.01-0.05
- 100 messages: ~$0.10-0.50
- 1,000 messages: ~$1-5

**Very affordable for personal use!**

### Monitor Your Usage
- **OpenAI**: https://platform.openai.com/usage
- **Anthropic**: https://console.anthropic.com/settings/usage

### Set Spending Limits
Both providers let you set monthly spending limits to avoid surprises.

---

## 🔒 Privacy & Security

✅ **Your conversations are stored locally** in your browser
✅ **No external database** - your data stays on your device
✅ **Direct API calls** - only you and the AI provider see your messages
✅ **No tracking** - no analytics or user tracking

**Keep your API key safe**:
- Never share it with anyone
- Never commit it to version control
- Monitor your usage regularly

---

## 🎨 What Makes This Special?

Unlike ChatGPT:
- ✅ **Full control** - You own and control everything
- ✅ **Privacy** - Data stays on your device
- ✅ **Customizable** - Modify anything you want
- ✅ **Cost-effective** - Pay only for what you use
- ✅ **Multi-provider** - Use OpenAI or Anthropic
- ✅ **No limits** - No message caps (except API limits)

---

## 🚀 Next Steps

Now that you're set up:

1. **Try different prompts** - Experiment with various tasks
2. **Explore features** - Check out markdown, code highlighting
3. **Customize settings** - Adjust temperature, max tokens
4. **Read the docs** - Learn about advanced features
5. **Have fun!** - Enjoy your personal AI assistant

---

## ✅ Quick Checklist

Before you start:
- [ ] API key obtained from OpenAI or Anthropic
- [ ] `.env.local` file created with your API key
- [ ] Dependencies installed (`npm install`)
- [ ] Development server running (`npm run dev`)
- [ ] Browser open at http://localhost:3000
- [ ] First message sent successfully

---

## 🎉 You're All Set!

**Enjoy your personal AI chat assistant!**

Need help? Check the other documentation files or review the troubleshooting section above.

Happy chatting! 🤖💬
