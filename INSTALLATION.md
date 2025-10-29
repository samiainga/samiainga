# 🚀 AI Chat Assistant - Installation Instructions

## 📍 Your Project Location

Your AI chatbot has been created in:
```
/vercel/sandbox/ai-chatbot/
```

---

## 🎯 Quick Start (Copy & Paste)

### Step 1: Navigate to Project
```bash
cd /vercel/sandbox/ai-chatbot
```

### Step 2: Get Your API Key

**Choose one:**

**Option A: OpenAI (Recommended)**
1. Visit: https://platform.openai.com/api-keys
2. Create an account and get your API key
3. Add $5-10 in credits (lasts a long time)

**Option B: Anthropic (Claude)**
1. Visit: https://console.anthropic.com/
2. Create an account and get your API key

### Step 3: Run Setup Wizard
```bash
./setup.sh
```

The wizard will guide you through configuration!

**OR** configure manually:

```bash
# Copy example file
cp .env.local.example .env.local

# Edit with your API key
nano .env.local
```

Add your configuration:
```env
# For OpenAI:
OPENAI_API_KEY=sk-your-key-here
API_PROVIDER=openai
OPENAI_MODEL=gpt-4o-mini

# For Anthropic:
# ANTHROPIC_API_KEY=sk-ant-your-key-here
# API_PROVIDER=anthropic
# ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
```

### Step 4: Install & Run
```bash
# Install dependencies (first time only)
npm install

# Start the app
npm run dev
```

### Step 5: Open Browser
```
http://localhost:3000
```

🎉 **Start chatting!**

---

## 📚 Documentation

All guides are in the `ai-chatbot` folder:

- **GET_STARTED.md** - Start here! Quick 3-step guide
- **README.md** - Project overview and features
- **SETUP_GUIDE.md** - Detailed setup and troubleshooting
- **FEATURES.md** - Complete feature list
- **QUICK_REFERENCE.md** - Quick reference card

---

## 🎨 What You Get

✅ ChatGPT-like interface
✅ Support for OpenAI & Anthropic
✅ Markdown & code highlighting
✅ Multiple conversations
✅ Dark theme UI
✅ Mobile responsive
✅ Privacy-focused (local storage)
✅ No limitations or restrictions

---

## 💰 Cost

**Very affordable!**
- Using gpt-4o-mini: ~$0.10-0.50 per 100 messages
- Much cheaper than ChatGPT Plus ($20/month)
- Pay only for what you use

---

## 🆘 Need Help?

1. Read **GET_STARTED.md** in the ai-chatbot folder
2. Check **SETUP_GUIDE.md** for troubleshooting
3. Review browser console for errors

---

## ✅ Checklist

- [ ] Navigate to `/vercel/sandbox/ai-chatbot`
- [ ] Get API key from OpenAI or Anthropic
- [ ] Run `./setup.sh` or create `.env.local`
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Open http://localhost:3000
- [ ] Start chatting!

---

**Your personal AI assistant is ready! 🤖💬**
