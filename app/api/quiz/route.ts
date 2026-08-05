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
      temperature: 0.4,
      messages: [
        {
          role: "system",
          content: `
Generate exactly 5 multiple-choice questions.

Return ONLY valid JSON.

Format:

[
  {
    "question":"...",
    "options":[
      "...",
      "...",
      "...",
      "..."
    ],
    "answer":"..."
  }
]

Do not return markdown.
Do not use \`\`\`.
Do not explain anything.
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

    const questions = JSON.parse(text);

    return NextResponse.json({
      questions,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        questions: [],
      },
      {
        status: 500,
      }
    );
  }
}