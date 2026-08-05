"use client";

import { motion } from "framer-motion";

type Props = {
  title: string;
  value: number | string;
  icon: string;
};

export default function DashboardStats({
  title,
  value,
  icon,
}: Props) {
  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        y: -5,
      }}
      transition={{
        duration: 0.2,
      }}
      className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 shadow-lg hover:border-red-500"
    >
      <div className="text-4xl mb-4">{icon}</div>

      <h2 className="text-gray-400 text-sm">
        {title}
      </h2>

      <p className="text-3xl md:text-4xl font-bold mt-2 text-white">
        {value}
      </p>
    </motion.div>
  );
}