import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY!,
  baseURL: "https://api.groq.com/openai/v1",
});

export async function POST(req: Request) {
  try {
    const { title, description } = await req.json();

    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `
Generate ONLY 5 YouTube search queries.

Return JSON only.

Example:
[
"Python OOP",
"Python Django",
"Python Projects",
"Python Interview",
"Python Flask"
]
`,
        },
        {
          role: "user",
          content: `
Video Title:
${title}

Description:
${description}
`,
        },
      ],
      temperature: 0.5,
    });

    return NextResponse.json({
      queries: JSON.parse(
        completion.choices[0].message.content || "[]"
      ),
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { queries: [] },
      { status: 500 }
    );
  }
}