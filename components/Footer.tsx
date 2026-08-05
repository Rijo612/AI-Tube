export default function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-800 py-8 text-center text-gray-400 px-4">
      <h2 className="text-lg sm:text-2xl font-bold text-white">
        AI Tube
      </h2>

      <p className="mt-2 text-sm sm:text-base">
        AI Powered Learning Platform
      </p>

      <p className="mt-3 text-sm sm:text-base">
        Developed by
        <span className="text-red-500 font-semibold">
          {" "}Rijo Thomas
        </span>
      </p>

      <p className="text-xs sm:text-sm mt-2">
        © 2026 All Rights Reserved
      </p>
    </footer>
  );
}