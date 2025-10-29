# AI Chatbot - Unlimited Multimodal Assistant

A powerful AI chatbot application with no limitations, supporting text, image, and video analysis.

## Features

- **Text Chat**: Real-time streaming responses with markdown support and code syntax highlighting
- **Image Analysis**: Upload and analyze images using vision-capable AI models
- **Video Analysis**: Extract frames from videos and analyze content
- **Multiple AI Providers**: Support for OpenAI, Anthropic (Claude), and Google (Gemini)
- **Conversation Management**: Create, save, and manage multiple conversations
- **Export/Import**: Backup and restore your conversations and settings
- **Customizable Settings**: Adjust temperature, max tokens, system prompts, and more
- **Dark Mode**: Automatic dark mode support based on system preferences
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Getting Started

### Prerequisites

- Node.js 18+ installed
- API key from at least one AI provider:
  - OpenAI: https://platform.openai.com/api-keys
  - Anthropic: https://console.anthropic.com/
  - Google AI: https://makersuite.google.com/app/apikey

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Configuration

1. Click the settings icon (gear) in the top-right corner
2. Select your preferred AI provider
3. Enter your API key
4. Choose a model
5. Adjust other settings as needed (temperature, max tokens, system prompt)
6. Click "Save Settings"

Your API keys are stored locally in your browser and never sent to any server except the AI provider's API.

## Usage

### Text Chat

1. Type your message in the input area at the bottom
2. Press Enter or click the send button
3. The AI will respond with streaming text

### Image Analysis

1. Click the image icon to upload an image
2. The image will be sent to a vision-capable model for analysis
3. The AI will describe and analyze the image content

### Video Analysis

1. Click the video icon to upload a video file
2. The app will extract frames from the video
3. The frames are sent to the AI for analysis
4. The AI will describe the video content based on the frames

### Conversation Management

- Click "New Conversation" to start a fresh chat
- Click on any conversation in the sidebar to switch to it
- Hover over a conversation and click the trash icon to delete it
- Use "Export Data" to backup all conversations and settings
- Use "Import Data" to restore from a backup file

## Building for Production

```bash
npm run build
```

This will create an optimized production build in the `.next` folder.

## Technology Stack

- **Framework**: Next.js 15 with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Markdown**: react-markdown with syntax highlighting
- **AI Integration**: Direct API calls to OpenAI, Anthropic, and Google

## Privacy & Security

- All data is stored locally in your browser's localStorage
- API keys are never sent to any server except the AI provider's official API
- No telemetry or tracking
- No external dependencies for data storage
- You have complete control over your data

## License

This project is for personal use only. All AI provider APIs are subject to their respective terms of service.

## Support

For issues or questions, please refer to the documentation of your chosen AI provider:
- OpenAI: https://platform.openai.com/docs
- Anthropic: https://docs.anthropic.com
- Google AI: https://ai.google.dev/docs
