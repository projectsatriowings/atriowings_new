"use client";

export default function AdminError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded-2xl border border-red-200 bg-white p-8 text-center space-y-4 shadow-sm">
      <h2 className="text-xl font-bold text-[#091e3e]">Unable to load admin view</h2>
      <p className="text-sm text-slate-500">
        A server error occurred while fetching data. No sensitive details were exposed.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-xl bg-[#06a3da] px-5 py-2 text-sm font-bold text-white hover:bg-[#0487b6] cursor-pointer"
      >
        Retry
      </button>
    </div>
  );
}
