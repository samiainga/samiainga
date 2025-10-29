import { NextRequest, NextResponse } from "next/server";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    // Get API configuration from environment variables
    const apiKey = process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY;
    const apiProvider = process.env.API_PROVIDER || "openai"; // openai or anthropic
    
    if (!apiKey) {
      return NextResponse.json(
        { 
          error: "API key not configured. Please set OPENAI_API_KEY or ANTHROPIC_API_KEY in .env.local file.",
          message: "⚠️ **API Configuration Required**\n\nTo use this chatbot, you need to configure an AI API provider:\n\n**Option 1: OpenAI**\n1. Get an API key from https://platform.openai.com/api-keys\n2. Create a `.env.local` file in the project root\n3. Add: `OPENAI_API_KEY=your-api-key-here`\n4. Add: `API_PROVIDER=openai`\n\n**Option 2: Anthropic (Claude)**\n1. Get an API key from https://console.anthropic.com/\n2. Create a `.env.local` file in the project root\n3. Add: `ANTHROPIC_API_KEY=your-api-key-here`\n4. Add: `API_PROVIDER=anthropic`\n\nAfter adding the keys, restart the development server."
        },
        { status: 200 }
      );
    }

    let responseMessage = "";

    if (apiProvider === "anthropic") {
      // Anthropic Claude API
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: process.env.ANTHROPIC_MODEL || "claude-3-5-sonnet-20241022",
          max_tokens: parseInt(process.env.MAX_TOKENS || "4096"),
          messages: messages.map((msg: Message) => ({
            role: msg.role,
            content: msg.content,
          })),
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        console.error("Anthropic API error:", error);
        throw new Error(`Anthropic API error: ${response.status}`);
      }

      const data = await response.json();
      responseMessage = data.content[0].text;
    } else {
      // OpenAI API (default)
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          messages: messages.map((msg: Message) => ({
            role: msg.role,
            content: msg.content,
          })),
          max_tokens: parseInt(process.env.MAX_TOKENS || "4096"),
          temperature: parseFloat(process.env.TEMPERATURE || "0.7"),
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        console.error("OpenAI API error:", error);
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      responseMessage = data.choices[0].message.content;
    }

    return NextResponse.json({ message: responseMessage });
  } catch (error) {
    console.error("Error in chat API:", error);
    return NextResponse.json(
      { 
        error: "Failed to process request",
        message: "Sorry, I encountered an error processing your request. Please check your API configuration and try again."
      },
      { status: 500 }
    );
  }
}
