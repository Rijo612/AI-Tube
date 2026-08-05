"use client";

import { useRouter } from "next/navigation";

const categories = [
  "All",
  "AI",
  "Programming",
  "Music",
  "Gaming",
  "Movies",
  "Sports",
  "News",
  "Education",
  "Technology",
  "Podcasts",
  "Live",
];

export default function CategoryBar() {
  const router = useRouter();

  return (
    <div className="w-full overflow-x-auto scrollbar-hide py-2">
      <div className="flex lg:justify-between w-max lg:w-full gap-2 lg:gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() =>
              router.push(
                category === "All"
                  ? "/"
                  : `/?q=${encodeURIComponent(category)}`
              )
            }
            className="
              flex-shrink-0
              bg-zinc-800
              hover:bg-red-600
              transition
              px-4
              py-2
              rounded-full
              text-xs
              sm:text-sm
              whitespace-nowrap
              text-white
            "
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}