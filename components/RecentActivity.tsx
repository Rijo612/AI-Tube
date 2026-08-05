"use client";

import { useEffect, useState } from "react";

type Activity = {
  text: string;
  time: string;
};

export default function RecentActivity() {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("recentActivity") || "[]"
    );

    setActivities(data);
  }, []);

  return (
    <div className="bg-zinc-900 rounded-xl p-6 mt-8">
      <h2 className="text-2xl font-bold mb-5">
        📅 Recent Activity
      </h2>

      {activities.length === 0 ? (
        <p className="text-gray-400">
          No recent activity.
        </p>
      ) : (
        <div className="space-y-3">
          {activities.map((item, index) => (
            <div
              key={index}
              className="bg-zinc-800 rounded-lg p-4"
            >
              <p>{item.text}</p>

              <p className="text-gray-500 text-sm mt-1">
                {item.time}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}