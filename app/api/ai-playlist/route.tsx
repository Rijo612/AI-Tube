import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY!,
  baseURL: "https://api.groq.com/openai/v1",
});

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();

    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `
You are an expert learning assistant.

Generate a YouTube learning playlist.

Rules:
- Return exactly 10 topics.
- Each topic should be short.
- Do NOT number them.
- Return one topic per line.
- No explanations.
`,
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.5,
    });

    const text =
      completion.choices[0].message.content ?? "";

    const playlist = text
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    return NextResponse.json({
      playlist,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        playlist: [],
      },
      {
        status: 500,
      }
    );
  }
}