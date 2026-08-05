import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY!,
  baseURL: "https://api.groq.com/openai/v1",
});

export async function summarizeVideo(
  title: string,
  description: string
): Promise<string> {
  try {
    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `
You are an expert YouTube assistant.

Summarize the video using ONLY the title and description.

Return:

📌 Summary

🔑 Key Points
• Point 1
• Point 2
• Point 3
• Point 4
• Point 5

🎯 Main Takeaway
`,
        },
        {
          role: "user",
          content: `
Title:
${title}

Description:
${description}
`,
        },
      ],
      temperature: 0.5,
      max_tokens: 500,
    });

    return (
      completion.choices[0].message.content ??
      "Unable to generate summary."
    );
  } catch (error) {
    console.error(error);
    return "Unable to generate summary.";
  }
}
export async function chatWithVideo(
  title: string,
  description: string,
  question: string,
  history: any[] = []
): Promise<string> {
  try {
    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
messages: [
  {
    role: "system",
    content: `
You are an AI YouTube assistant.

Only answer using the video's title and description.

If the answer is not available in the title or description, clearly say so.

Video Title:
${title}

Video Description:
${description}
`,
  },

  ...history,

  {
    role: "user",
    content: question,
  },
],
      temperature: 0.4,
      max_tokens: 400,
    });

    return (
      completion.choices[0].message.content ??
      "Unable to answer."
    );
  } catch (error) {
    console.error(error);
    return "Unable to answer.";
  }
}