import type { Context } from "@netlify/functions";
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic();

export default async (req: Request, _context: Context) => {
  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  let tickers: string[] = [];
  try {
    const body = await req.json();
    if (Array.isArray(body?.tickers)) {
      tickers = body.tickers.filter((t: unknown) => typeof t === "string");
    }
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (tickers.length === 0) {
    return Response.json({ error: "No tickers supplied" }, { status: 400 });
  }

  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 1024,
      system:
        'You are a data assistant. Return ONLY a valid JSON object mapping ASX stock tickers to their current share price in AUD as numbers. No other text, no markdown fences, no explanation. Example format: {"BHP":42.50,"CSL":280.10}',
      messages: [
        {
          role: "user",
          content: `Search for the current ASX share prices in AUD for these tickers and return ONLY JSON: ${tickers.join(", ")}`,
        },
      ],
      tools: [{ type: "web_search_20250305", name: "web_search" }],
    });

    const text = message.content
      .filter((b: any) => b.type === "text")
      .map((b: any) => b.text)
      .join("");

    const match = text.match(/\{[\s\S]*\}/);
    const cleaned = (match ? match[0] : text).replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    return Response.json(parsed, {
      headers: { "Cache-Control": "public, max-age=60" },
    });
  } catch (err) {
    console.error("prices function error", err);
    const msg = err instanceof Error ? err.message : "Unknown error";
    return Response.json({ error: msg }, { status: 502 });
  }
};

export const config = {
  path: "/api/prices",
};
