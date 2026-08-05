import { NextResponse } from "next/server";
import OpenAI from "openai";
import { searchSingleVideo } from "@/lib/youtube";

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
- Return exactly 10 learning topics.
- One topic per line.
- No numbering.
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

    const text = completion.choices[0].message.content ?? "";

    const topics = text
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    const videos = [];

    for (const topic of topics) {
      try {
        const video = await searchSingleVideo(topic);

        if (video) {
          videos.push(video);
        }
      } catch (err) {
        console.error(`Failed to search for topic: ${topic}`, err);
      }
    }

    return NextResponse.json({
      videos,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        videos: [],
      },
      {
        status: 500,
      }
    );
  }
}