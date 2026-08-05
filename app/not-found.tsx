import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center">
      <h1 className="text-7xl font-bold text-red-500">
        404
      </h1>

      <p className="mt-4 text-xl">
        Page Not Found
      </p>

      <Link
        href="/"
        className="mt-8 bg-red-600 px-6 py-3 rounded-lg"
      >
        Go Home
      </Link>
    </div>
  );
}