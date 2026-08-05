"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type VideoCardProps = {
  title: string;
  channel: string;
  views: string;
  thumbnail: string;
  videoId: string;
};

export default function VideoCard({
  title,
  channel,
  views,
  thumbnail,
  videoId,
}: VideoCardProps) {
  return (
    <Link href={`/watch/${videoId}`}>
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className="w-full cursor-pointer bg-black overflow-hidden rounded-lg"
      >
        {/* Thumbnail */}
        <img
          src={thumbnail}
          alt={title}
          className="w-full aspect-video object-cover rounded-lg"
        />

        {/* Details */}
        <div className="px-2 py-3">
          <h2 className="text-white text-sm md:text-base font-semibold line-clamp-2 leading-5">
            {title}
          </h2>

          <p className="text-gray-400 text-xs md:text-sm mt-1">
            {channel}
          </p>

          <p className="text-gray-500 text-xs mt-1">
            {views}
          </p>
        </div>
      </motion.div>
    </Link>
  );
}