export function addRecentActivity(text: string) {
  const activity = {
    text,
    time: new Date().toLocaleString(),
  };

  const history = JSON.parse(
    localStorage.getItem("recentActivity") || "[]"
  );

  history.unshift(activity);

  localStorage.setItem(
    "recentActivity",
    JSON.stringify(history.slice(0, 20))
  );
}