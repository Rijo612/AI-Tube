"use client";
import ExportPDFButton from "./ExportPDFButton";
import { useState } from "react";

type Props = {
  title: string;
  description: string;
};

export default function GenerateSummary({
  title,
  description,
}: Props) {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate() {
    setLoading(true);

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      setSummary(data.summary);
    } catch (err) {
      console.error(err);
      setSummary("Unable to generate AI summary.");
    }

    setLoading(false);
  }

  return (
    <div className="mt-6">
      <button
        onClick={handleGenerate}
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold"
      >
        {loading ? "Generating..." : "✨ Generate AI Summary"}
      </button>

      {summary && (
        <div className="mt-6 bg-zinc-900 p-5 rounded-xl">
          <h2 className="text-xl font-bold mb-3">
            🤖 AI Summary
          </h2>
          <ExportPDFButton
  title={title}
  summary={summary}
/>
          <div className="whitespace-pre-wrap">
            {summary}
          </div>
        </div>
      )}
    </div>
  );
}