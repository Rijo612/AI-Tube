import { NextResponse } from "next/server";

const API_KEY = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q");

    if (!q) {
      return NextResponse.json([]);
    }

    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=6&q=${encodeURIComponent(
        q
      )}&key=${API_KEY}`
    );

    const data = await response.json();

    const suggestions =
      data.items?.map((item: any) => ({
        title: item.snippet.title,
      })) || [];

    return NextResponse.json(suggestions);
  } catch (error) {
    console.error(error);

    return NextResponse.json([]);
  }
}