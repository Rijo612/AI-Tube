export default function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="bg-zinc-800 rounded-xl overflow-hidden">
        <div className="w-full h-52 bg-zinc-700"></div>

        <div className="p-4 space-y-3">
          <div className="h-5 bg-zinc-700 rounded w-4/5"></div>

          <div className="h-4 bg-zinc-700 rounded w-2/3"></div>

          <div className="h-4 bg-zinc-700 rounded w-1/3"></div>
        </div>
      </div>
    </div>
  );
}
