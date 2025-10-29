#!/bin/bash

# AI Chat Assistant - Quick Setup Script
# This script helps you set up the chatbot quickly

echo "🤖 AI Chat Assistant - Setup Wizard"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node --version) detected"
echo ""

# Check if .env.local already exists
if [ -f ".env.local" ]; then
    echo "⚠️  .env.local file already exists."
    read -p "Do you want to overwrite it? (y/N): " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "Keeping existing .env.local file."
        echo ""
    else
        rm .env.local
    fi
fi

# Create .env.local if it doesn't exist
if [ ! -f ".env.local" ]; then
    echo "📝 Let's configure your API settings..."
    echo ""
    echo "Which AI provider do you want to use?"
    echo "1) OpenAI (GPT-4, GPT-3.5)"
    echo "2) Anthropic (Claude)"
    read -p "Enter your choice (1 or 2): " provider_choice
    echo ""

    if [ "$provider_choice" = "1" ]; then
        echo "You chose OpenAI"
        read -p "Enter your OpenAI API key (starts with sk-): " api_key
        echo ""
        echo "Which model do you want to use?"
        echo "1) gpt-4o-mini (Recommended - Fast & Affordable)"
        echo "2) gpt-4o (Most Capable)"
        echo "3) gpt-4-turbo (Previous Generation)"
        echo "4) gpt-3.5-turbo (Fastest & Cheapest)"
        read -p "Enter your choice (1-4): " model_choice
        
        case $model_choice in
            1) model="gpt-4o-mini" ;;
            2) model="gpt-4o" ;;
            3) model="gpt-4-turbo" ;;
            4) model="gpt-3.5-turbo" ;;
            *) model="gpt-4o-mini" ;;
        esac
        
        cat > .env.local << EOF
# OpenAI Configuration
OPENAI_API_KEY=$api_key
API_PROVIDER=openai
OPENAI_MODEL=$model

# Optional Parameters
MAX_TOKENS=4096
TEMPERATURE=0.7
EOF
        echo "✅ Created .env.local with OpenAI configuration"
        
    elif [ "$provider_choice" = "2" ]; then
        echo "You chose Anthropic (Claude)"
        read -p "Enter your Anthropic API key (starts with sk-ant-): " api_key
        echo ""
        echo "Which model do you want to use?"
        echo "1) claude-3-5-sonnet-20241022 (Recommended - Latest)"
        echo "2) claude-3-opus-20240229 (Most Powerful)"
        echo "3) claude-3-sonnet-20240229 (Balanced)"
        read -p "Enter your choice (1-3): " model_choice
        
        case $model_choice in
            1) model="claude-3-5-sonnet-20241022" ;;
            2) model="claude-3-opus-20240229" ;;
            3) model="claude-3-sonnet-20240229" ;;
            *) model="claude-3-5-sonnet-20241022" ;;
        esac
        
        cat > .env.local << EOF
# Anthropic Configuration
ANTHROPIC_API_KEY=$api_key
API_PROVIDER=anthropic
ANTHROPIC_MODEL=$model

# Optional Parameters
MAX_TOKENS=4096
TEMPERATURE=0.7
EOF
        echo "✅ Created .env.local with Anthropic configuration"
    else
        echo "❌ Invalid choice. Please run the script again."
        exit 1
    fi
    echo ""
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install dependencies"
        exit 1
    fi
    echo "✅ Dependencies installed successfully"
    echo ""
else
    echo "✅ Dependencies already installed"
    echo ""
fi

# Build the application
echo "🔨 Building the application..."
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi
echo "✅ Build successful"
echo ""

echo "🎉 Setup complete!"
echo ""
echo "To start the development server, run:"
echo "  npm run dev"
echo ""
echo "Then open your browser to: http://localhost:3000"
echo ""
echo "For more information, see:"
echo "  - README.md (Quick overview)"
echo "  - SETUP_GUIDE.md (Detailed guide)"
echo ""
echo "Happy chatting! 🤖💬"
