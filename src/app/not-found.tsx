import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#091e3e] text-white flex flex-col items-center justify-center p-6 text-center space-y-5">
      <span className="rounded-full border border-[#06a3da]/40 bg-[#06a3da]/15 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#38bdf8]">
        404 Error
      </span>
      <h1 className="text-4xl sm:text-6xl font-extrabold">Page Not Found</h1>
      <p className="max-w-md text-slate-300 text-sm sm:text-base">
        The page you are looking for may have been moved or does not exist.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-6 py-3 text-sm font-bold text-white hover:bg-[#0487b6] transition"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  );
}
