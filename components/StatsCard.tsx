type Props = {
  title: string;
  value: number | string;
  color: string;
};

export default function StatsCard({
  title,
  value,
  color,
}: Props) {
  return (
    <div className="bg-zinc-900 rounded-xl p-6 shadow-lg">
      <h2 className="text-gray-400 text-lg">{title}</h2>

      <h1
        className={`text-4xl font-bold mt-4 ${color}`}
      >
        {value}
      </h1>
    </div>
  );
}