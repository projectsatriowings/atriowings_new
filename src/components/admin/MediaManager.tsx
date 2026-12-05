"use client";

import { useActionState, useState } from "react";
import {
  uploadMediaAssetAction,
  deleteMediaAssetAction,
  type ActionResponse,
} from "@/app/actions/admin-cms";
import { Upload, Trash2, Copy, Check, CheckCircle2, AlertCircle } from "lucide-react";

interface MediaItem {
  id: string;
  filename: string;
  url: string;
  mimeType: string;
  size: number;
  category: string;
  altText: string | null;
  createdAt: string;
}

export default function MediaManager({ assets }: { assets: MediaItem[] }) {
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [state, action, isPending] = useActionState<ActionResponse | null, FormData>(
    uploadMediaAssetAction,
    null
  );

  const filtered = assets.filter(
    (a) =>
      !search.trim() ||
      a.filename.toLowerCase().includes(search.toLowerCase()) ||
      a.category.toLowerCase().includes(search.toLowerCase())
  );

  const copyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#091e3e]">Media Library</h1>
        <p className="mt-1 text-sm text-slate-500">
          Upload validated images (JPG, PNG, WEBP, SVG) for services, blogs, and portfolio items.
        </p>
      </div>

      <form action={action} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-[#091e3e]">Upload New Media</h2>
        {state && (
          <div className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm ${state.success ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
            {state.success ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
            <span>{state.message}</span>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input type="file" name="file" accept=".jpg,.jpeg,.png,.webp,.svg" required className="text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-[#eef9ff] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#06a3da]" />
          <select name="category" className="rounded-xl border border-slate-200 px-3 py-2 text-sm">
            <option value="general">General</option>
            <option value="services">Services</option>
            <option value="blogs">Blogs</option>
            <option value="portfolio">Portfolio</option>
            <option value="clients">Clients</option>
          </select>
          <input name="altText" placeholder="Alt text description" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" />
        </div>
        <button type="submit" disabled={isPending} className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-4 py-2 text-sm font-bold text-white hover:bg-[#0487b6] cursor-pointer">
          <Upload className="h-4 w-4" />
          {isPending ? "Uploading..." : "Upload Image"}
        </button>
      </form>

      <div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search uploaded media..."
          className="w-full max-w-sm rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          No uploaded media assets yet. Existing brand assets are also available under <code className="font-mono">/img/...</code>.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((a) => (
            <div key={a.id} className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
              <img src={a.url} alt={a.altText || a.filename} className="h-36 w-full object-cover bg-slate-100" />
              <div className="p-3 space-y-2">
                <p className="text-xs font-bold text-[#091e3e] truncate">{a.filename}</p>
                <p className="text-[11px] text-slate-400">
                  {a.category} • {(a.size / 1024).toFixed(1)} KB
                </p>
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => copyUrl(a.id, a.url)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-700 hover:border-[#06a3da] cursor-pointer"
                  >
                    {copiedId === a.id ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                    {copiedId === a.id ? "Copied" : "Copy URL"}
                  </button>
                  <form action={deleteMediaAssetAction}>
                    <input type="hidden" name="id" value={a.id} />
                    <button type="submit" className="rounded-lg border border-red-200 p-1 text-red-600 hover:bg-red-50 cursor-pointer">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
