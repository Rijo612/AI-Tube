export type HistoryVideo = {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
};

export function saveHistory(video: HistoryVideo) {
  const history = JSON.parse(
    localStorage.getItem("watchHistory") || "[]"
  );

  const filtered = history.filter(
    (item: HistoryVideo) => item.id !== video.id
  );

  filtered.unshift(video);

  localStorage.setItem(
    "watchHistory",
    JSON.stringify(filtered.slice(0, 30))
  );
}

export function getHistory(): HistoryVideo[] {
  return JSON.parse(
    localStorage.getItem("watchHistory") || "[]"
  );
}

export function clearHistory() {
  localStorage.removeItem("watchHistory");
}