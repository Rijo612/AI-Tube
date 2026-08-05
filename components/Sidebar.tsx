"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { FaUser } from "react-icons/fa";
import {
  FaHome,
  FaFire,
  FaMusic,
  FaGamepad,
  FaNewspaper,
  FaGraduationCap,
  FaFootballBall,
  FaClock,
  FaHeart,
  FaChartBar,
  FaHistory,
} from "react-icons/fa";

const items = [
  { icon: <FaHome />, label: "Home", href: "/" },
  { icon: <FaChartBar />, label: "Dashboard", href: "/dashboard" },
  { icon: <FaFire />, label: "Trending", href: "/" },
  { icon: <FaMusic />, label: "Music", href: "/?q=music" },
  { icon: <FaGamepad />, label: "Gaming", href: "/?q=gaming" },
  { icon: <FaNewspaper />, label: "News", href: "/?q=news" },
  { icon: <FaGraduationCap />, label: "Education", href: "/?q=education" },
  { icon: <FaFootballBall />, label: "Sports", href: "/?q=sports" },
  { icon: <FaHeart />, label: "Liked Videos", href: "/liked" },
  { icon: <FaClock />, label: "Watch Later", href: "/watch-later" },
  { icon: <FaHistory />, label: "History", href: "/history" },
  { icon: <FaUser />, label: "About", href: "/about" },
];

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function Sidebar({
  isOpen,
  onClose,
}: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0
          h-screen w-64
          bg-black
          border-r border-zinc-800
          p-4
          z-50
          transform transition-transform duration-300

          ${isOpen ? "translate-x-0" : "-translate-x-full"}

          lg:translate-x-0
          lg:static
          lg:flex-shrink-0
        `}
      >
        {/* Mobile Header */}
        <div className="flex justify-between items-center mb-6 lg:hidden">
          <h2 className="text-white font-bold text-xl">
            AI Tube
          </h2>

          <button onClick={onClose}>
            <X className="text-white" size={24} />
          </button>
        </div>

        {/* Menu */}
        <div className="space-y-2">
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={onClose}
            >
              <div className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-zinc-800 transition text-white">
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </aside>
    </>
  );
}