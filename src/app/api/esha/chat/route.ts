import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { buildSystemPrompt, ChatMessage, DesignContext, ESHA_FALLBACK_MESSAGE } from "@/lib/esha";

export const dynamic = "force-dynamic";

const MODEL = process.env.ESHA_MODEL || "claude-sonnet-5";

interface ChatRequestBody {
  messages: ChatMessage[];
  context?: DesignContext;
}

export async function POST(request: Request) {
  let body: ChatRequestBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { messages, context } = body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: "messages is required" }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ reply: ESHA_FALLBACK_MESSAGE, configured: false });
  }

  try {
    const client = new Anthropic({ apiKey });
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 512,
      system: buildSystemPrompt(context),
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    });

    const reply = response.content
      .filter((block) => block.type === "text")
      .map((block) => ("text" in block ? block.text : ""))
      .join("\n")
      .trim();

    return NextResponse.json({
      reply: reply || "Sorry, I didn't quite catch that — could you try again?",
      configured: true,
    });
  } catch (error) {
    console.error("Esha chat error:", error);
    return NextResponse.json(
      { error: "Esha is having trouble responding right now. Please try again shortly." },
      { status: 502 }
    );
  }
}
