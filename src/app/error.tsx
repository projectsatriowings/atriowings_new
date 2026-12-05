"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
      <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
        Something went wrong
      </span>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#091e3e]">
        We couldn&apos;t load this page
      </h1>
      <p className="max-w-md text-sm text-slate-500">
        An unexpected error occurred. Please try again or return to the homepage.
      </p>
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={reset}
          className="rounded-xl bg-[#06a3da] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0487b6] cursor-pointer"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-[#091e3e] hover:border-[#06a3da]"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
