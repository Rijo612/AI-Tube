import { NextResponse } from "next/server";
import { summarizeVideo } from "../../../lib/ai";

export async function POST(request: Request) {
  try {
    const { title, description } = await request.json();

    const summary = await summarizeVideo(title, description);

    return NextResponse.json({ summary });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        summary: "Unable to generate summary.",
      },
      {
        status: 500,
      }
    );
  }
}