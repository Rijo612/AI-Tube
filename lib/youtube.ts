const API_KEY = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;

const BASE_URL = "https://www.googleapis.com/youtube/v3";

// Search Videos
export async function searchVideos(query: string) {
  const url =
    `${BASE_URL}/search?` +
    `part=snippet&type=video&maxResults=12&q=${encodeURIComponent(query)}&key=${API_KEY}`;

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await response.text();
    console.error("Search API Error:", error);
    throw new Error(error);
  }

  const data = await response.json();

  return data.items || [];
}

// Get Popular Videos
export async function getPopularVideos() {
  const url =
    `${BASE_URL}/videos?` +
    `part=snippet,statistics&chart=mostPopular&regionCode=US&maxResults=12&key=${API_KEY}`;

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await response.text();
    console.error("Popular Videos API Error:", error);
    throw new Error(error);
  }

  const data = await response.json();

  return data.items || [];
}

// Get Single Video Details
export async function getVideoDetails(videoId: string) {
  const url =
    `${BASE_URL}/videos?` +
    `part=snippet,statistics&id=${videoId}&key=${API_KEY}`;

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await response.text();
    console.error("Video Details API Error:", error);
    throw new Error(error);
  }

  const data = await response.json();

  return data.items?.[0];
}

// Get Related Videos
export async function getRelatedVideos(videoId: string) {
  // First get the current video's title
  const video = await getVideoDetails(videoId);

  if (!video) {
    return [];
  }

  const title = encodeURIComponent(video.snippet.title);

  const url =
    `${BASE_URL}/search?` +
    `part=snippet&type=video&maxResults=10&q=${title}&key=${API_KEY}`;

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await response.text();
    console.error("Related Videos API Error:", error);
    return [];
  }

  const data = await response.json();

  // Remove the current video from the results
  return (data.items || []).filter(
    (item: any) => item.id.videoId !== videoId
  );
}
export async function searchSingleVideo(query: string) {
  const url =
    `${BASE_URL}/search?` +
    `part=snippet&type=video&maxResults=1&q=${encodeURIComponent(
      query
    )}&key=${API_KEY}`;

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to search YouTube");
  }

  const data = await response.json();

  return data.items[0] ?? null;
}