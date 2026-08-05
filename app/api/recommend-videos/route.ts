import { NextRequest, NextResponse } from "next/server";
import { searchVideos } from "@/lib/youtube";

export async function POST(req: NextRequest) {
  try {
    const { query } = await req.json();

    const videos = await searchVideos(query);

    return NextResponse.json(videos);
  } catch (error) {
    console.error(error);

    return NextResponse.json([], {
      status: 500,
    });
  }
}