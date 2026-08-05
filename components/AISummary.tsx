type Props = {
  summary: string;
};

export default function AISummary({ summary }: Props) {
  return (
    <div className="mt-8 bg-zinc-900 rounded-2xl p-6 border border-zinc-700">
      <h2 className="text-2xl font-bold mb-4">
        🤖 AI Summary
      </h2>

      <pre className="whitespace-pre-wrap text-gray-300 leading-7 font-sans">
        {summary}
      </pre>
    </div>
  );
}