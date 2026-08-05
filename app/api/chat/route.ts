import { NextResponse } from "next/server";
import { chatWithVideo } from "../../../lib/ai";

export async function POST(request: Request) {
  try {
    const {
      title,
      description,
      question,
      history,
    } = await request.json();

    const answer = await chatWithVideo(
      title,
      description,
      question,
      history
    );

    return NextResponse.json({
      answer,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        answer: "Unable to answer.",
      },
      {
        status: 500,
      }
    );
  }
}