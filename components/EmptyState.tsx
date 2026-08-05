import Link from "next/link";

type Props = {
  emoji: string;
  title: string;
  description: string;
};

export default function EmptyState({
  emoji,
  title,
  description,
}: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="text-7xl mb-6">{emoji}</div>

      <h2 className="text-3xl font-bold">{title}</h2>

      <p className="text-gray-400 mt-3 max-w-md">
        {description}
      </p>

      <Link
        href="/"
        className="mt-8 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold transition"
      >
        Explore Videos
      </Link>
    </div>
  );
}