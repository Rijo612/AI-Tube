import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY!,
  baseURL: "https://api.groq.com/openai/v1",
});

export async function POST(request: Request) {
  try {
    const { title, description } = await request.json();

    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      temperature: 0.3,
      messages: [
        {
          role: "system",
          content: `
Generate exactly 8 study flashcards.

Return ONLY valid JSON.

Format:

[
  {
    "front":"Question",
    "back":"Answer"
  }
]

No markdown.
No explanation.
No \`\`\`.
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
    });

    const text =
      completion.choices[0].message.content ?? "[]";

    let cards = [];

    try {
      cards = JSON.parse(text);
    } catch {
      console.log(text);
    }

    return NextResponse.json({
      cards,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        cards: [],
      },
      {
        status: 500,
      }
    );
  }
}