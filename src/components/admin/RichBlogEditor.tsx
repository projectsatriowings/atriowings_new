"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  upsertBlogPostAction,
  uploadBlogCoverImageAction,
  type ActionResponse,
} from "@/app/actions/admin-cms";
import { sanitizeBlogHtml } from "@/lib/sanitize-html";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowLeft,
  Bold,
  CheckCircle2,
  Code2,
  Eye,
  FileEdit,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Minus,
  Quote,
  Redo2,
  RemoveFormatting,
  Save,
  Send,
  Strikethrough,
  Underline,
  Undo2,
  Unlink,
  Upload,
  AlertCircle,
} from "lucide-react";

export interface BlogEditorItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  authorName: string;
  categoryId: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  isFeatured: boolean;
  readTime: string | null;
  publishedAt: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  ogImage: string | null;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 140);
}

function markdownToInitialHtml(raw: string): string {
  if (!raw) return "";
  if (/<\/?(p|h[1-6]|div|ul|ol|li|blockquote)\b/i.test(raw)) {
    return raw;
  }
  const blocks = raw.split(/\n{2,}/).filter((b) => b.trim().length > 0);
  return blocks
    .map((block) => {
      const t = block.trim();
      if (t.startsWith("## ")) {
        return `<h2>${t.replace(/^##\s+/, "")}</h2>`;
      }
      if (t.startsWith("- ")) {
        const items = t
          .split("\n")
          .map((l) => `<li>${l.replace(/^-\s+/, "").trim()}</li>`)
          .join("");
        return `<ul>${items}</ul>`;
      }
      return `<p>${t}</p>`;
    })
    .join("");
}

export default function RichBlogEditor({
  initialPost,
  categories,
  onCancel,
}: {
  initialPost: BlogEditorItem | null;
  categories: Array<{ id: string; name: string }>;
  onCancel: () => void;
}) {
  const isNew = !initialPost?.id;
  const [viewTab, setViewTab] = useState<"editor" | "preview">("editor");
  const [editorMode, setEditorMode] = useState<"compose" | "html">("compose");

  const [title, setTitle] = useState(initialPost?.title || "");
  const [slug, setSlug] = useState(initialPost?.slug || "");
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [categoryId, setCategoryId] = useState(
    initialPost?.categoryId || categories[0]?.id || ""
  );
  const [readTime, setReadTime] = useState(initialPost?.readTime || "");
  const [authorName, setAuthorName] = useState(
    initialPost?.authorName || "Atriowings Editorial Team"
  );
  const [coverImage, setCoverImage] = useState(initialPost?.coverImage || "");
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt || "");
  const [content, setContent] = useState(() =>
    markdownToInitialHtml(initialPost?.content || "")
  );
  const [isPublished, setIsPublished] = useState(
    initialPost ? initialPost.status === "PUBLISHED" : true
  );
  const [isFeatured, setIsFeatured] = useState(initialPost?.isFeatured ?? false);
  const [seoTitle, setSeoTitle] = useState(initialPost?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(
    initialPost?.seoDescription || ""
  );

  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadFeedback, setUploadFeedback] = useState<string | null>(null);
  const [submitStatus, setSubmitStatus] = useState<"DRAFT" | "PUBLISHED">(
    isPublished ? "PUBLISHED" : "DRAFT"
  );

  const composeRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  const [state, formAction, isPending] = useActionState<
    ActionResponse | null,
    FormData
  >(upsertBlogPostAction, null);

  // Return to blog list after successful save/publish
  useEffect(() => {
    if (state?.success) {
      router.refresh();
      onCancel();
    }
  }, [state, router, onCancel]);

  // Sync contentEditable when switching into compose mode
  useEffect(() => {
    if (editorMode === "compose" && viewTab === "editor" && composeRef.current) {
      if (composeRef.current.innerHTML !== content) {
        composeRef.current.innerHTML = content;
      }
    }
  }, [editorMode, viewTab]);

  // Auto-calculate word / char / read time stats
  const plainText = content
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const wordCount = plainText ? plainText.split(" ").length : 0;
  const charCount = plainText.length;
  const approxReadMin = Math.max(1, Math.ceil(wordCount / 200));

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugTouched) {
      setSlug(slugify(val));
    }
  };

  const execCmd = (command: string, value?: string) => {
    if (editorMode !== "compose" || !composeRef.current) return;
    composeRef.current.focus();
    document.execCommand(command, false, value);
    setContent(composeRef.current.innerHTML);
  };

  const handleInsertLink = () => {
    const url = window.prompt("Enter link URL (https://...):");
    if (!url) return;
    if (/^https?:\/\/|^\/|^mailto:/i.test(url.trim())) {
      execCmd("createLink", url.trim());
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    setUploadFeedback(null);

    const fd = new FormData();
    fd.append("file", file);
    const res = await uploadBlogCoverImageAction(fd);
    setUploadingImage(false);

    if (res.success && res.url) {
      setCoverImage(res.url);
      setUploadFeedback("Cover image uploaded.");
    } else {
      setUploadFeedback(res.message || "Upload failed.");
    }
    e.target.value = "";
  };

  const handleActionClick = (targetStatus: "DRAFT" | "PUBLISHED") => {
    setSubmitStatus(targetStatus);
    setIsPublished(targetStatus === "PUBLISHED");
    // Ensure latest compose HTML is synced before submit
    if (editorMode === "compose" && composeRef.current) {
      setContent(composeRef.current.innerHTML);
    }
    setTimeout(() => {
      formRef.current?.requestSubmit();
    }, 0);
  };

  return (
    <div className="space-y-5">
      {/* Top Page Title Bar */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-[#06a3da] hover:text-[#06a3da] transition cursor-pointer"
          aria-label="Back to articles"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#091e3e] flex items-center gap-2">
            {isNew ? "Write New Blog Post" : "Edit Blog Post"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Draft and publish a new educational article or company announcement.
          </p>
        </div>
      </div>

      {/* Main Editor Card */}
      <form
        ref={formRef}
        action={formAction}
        className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
      >
        <input type="hidden" name="id" value={initialPost?.id || ""} />
        <input type="hidden" name="status" value={submitStatus} />
        <input type="hidden" name="content" value={content} />

        {/* Editor / Live Preview Tabs + Published Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-4 bg-slate-50/50">
          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewTab("editor")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                viewTab === "editor"
                  ? "bg-[#06a3da] text-white shadow-sm shadow-[#06a3da]/25"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <FileEdit className="h-3.5 w-3.5" />
              Article Editor
            </button>
            <button
              type="button"
              onClick={() => setViewTab("preview")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                viewTab === "preview"
                  ? "bg-[#06a3da] text-white shadow-sm shadow-[#06a3da]/25"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Live Preview
            </button>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => {
                setIsPublished(e.target.checked);
                setSubmitStatus(e.target.checked ? "PUBLISHED" : "DRAFT");
              }}
              className="h-4 w-4 rounded border-slate-300 accent-[#06a3da]"
            />
            Published on public site
          </label>
        </div>

        {state && (
          <div
            className={`mx-6 mt-5 flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
              state.success
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {state.success ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{state.message}</span>
          </div>
        )}

        {viewTab === "preview" ? (
          <div className="p-6 sm:p-10 space-y-6 max-w-4xl mx-auto">
            {coverImage && (
              <img
                src={coverImage}
                alt={title || "Cover preview"}
                className="w-full max-h-80 object-cover rounded-2xl border border-slate-200"
              />
            )}
            <div className="space-y-2">
              <span className="inline-block rounded-full bg-[#eef9ff] px-3 py-1 text-xs font-bold text-[#06a3da]">
                {categories.find((c) => c.id === categoryId)?.name || "Article"}
              </span>
              <h2 className="text-3xl font-extrabold text-[#091e3e]">
                {title || "Untitled Blog Post"}
              </h2>
              <p className="text-xs text-slate-500">
                By {authorName} • {readTime || `~${approxReadMin} min read`}
              </p>
            </div>
            {excerpt && (
              <p className="rounded-xl border-l-4 border-[#06a3da] bg-[#eef9ff]/50 p-4 text-sm font-semibold text-[#091e3e]">
                {excerpt}
              </p>
            )}
            <div
              className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-3 [&_h1]:text-2xl [&_h1]:font-extrabold [&_h1]:text-[#091e3e] [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#091e3e] [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-4 [&_blockquote]:border-slate-300 [&_blockquote]:pl-4 [&_blockquote]:italic [&_a]:text-[#06a3da] [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(content) }}
            />
          </div>
        ) : (
          <div className="p-6 space-y-6">
            {/* Title & Slug */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-8">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Article Title <span className="text-red-500">*</span>
                </label>
                <input
                  name="title"
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  required
                  placeholder="e.g. 10 Proven SEO Strategies That Drive Real Conversions"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
                />
              </div>

              <div className="lg:col-span-4">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  URL Slug <span className="text-red-500">*</span>
                </label>
                <input
                  name="slug"
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(e.target.value);
                  }}
                  required
                  placeholder="10-seo-strategies"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-mono focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
                />
                <p className="mt-1 text-[11px] text-slate-400">
                  Live URL:{" "}
                  <span className="text-[#06a3da] font-medium">
                    /blogs/{slug || "your-slug"}
                  </span>
                </p>
              </div>
            </div>

            {/* Category, Estimated Read Time, Author Display Name */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Category
                </label>
                <select
                  name="categoryId"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
                >
                  <option value="">Uncategorized</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Estimated Read Time
                </label>
                <input
                  name="readTime"
                  value={readTime}
                  onChange={(e) => setReadTime(e.target.value)}
                  placeholder="e.g. 8 min read (or leave blank to auto-calculate)"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Author Display Name
                </label>
                <input
                  name="authorName"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
                />
              </div>
            </div>

            {/* Featured Cover Image */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                Featured Cover Image
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  name="coverImage"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="Upload image or paste URL (e.g. /img/Services/... or https://...)"
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,.svg"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadingImage}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#06a3da] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0487b6] disabled:opacity-60 cursor-pointer shrink-0 shadow-sm shadow-[#06a3da]/20"
                >
                  {uploadingImage ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Upload className="h-4 w-4" />
                  )}
                  {uploadingImage ? "Uploading..." : "Upload Image"}
                </button>
              </div>
              {uploadFeedback && (
                <p className="text-xs text-slate-500">{uploadFeedback}</p>
              )}
              {coverImage && (
                <img
                  src={coverImage}
                  alt="Cover thumbnail"
                  className="h-24 w-40 rounded-xl object-cover border border-slate-200 mt-1"
                />
              )}
            </div>

            {/* Short Excerpt / Summary */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Short Excerpt / Summary <span className="text-red-500">*</span>
              </label>
              <textarea
                name="excerpt"
                rows={2}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                required
                placeholder="Brief 1-2 sentence overview shown on blog cards and search engine descriptions..."
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
              />
            </div>

            {/* Article Body Content — Blogger & Medium Style Editor */}
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-bold text-slate-700">
                  Article Body Content <span className="text-red-500">*</span>
                </label>
                <span className="text-[11px] text-slate-400">
                  Blogger &amp; Medium Style Editor — Compose &amp; HTML views supported
                </span>
              </div>

              <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
                {/* Editor Toolbar */}
                <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 bg-slate-50/70 px-3 py-2">
                  {/* Compose / HTML Switcher */}
                  <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 mr-1">
                    <button
                      type="button"
                      onClick={() => setEditorMode("compose")}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                        editorMode === "compose"
                          ? "bg-[#eef9ff] text-[#06a3da]"
                          : "text-slate-600 hover:text-[#091e3e]"
                      }`}
                    >
                      <FileEdit className="h-3.5 w-3.5" />
                      Compose
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorMode("html")}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                        editorMode === "html"
                          ? "bg-[#eef9ff] text-[#06a3da]"
                          : "text-slate-600 hover:text-[#091e3e]"
                      }`}
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      HTML
                    </button>
                  </div>

                  <button type="button" onClick={() => execCmd("undo")} title="Undo" className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-200/70 cursor-pointer">
                    <Undo2 className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => execCmd("redo")} title="Redo" className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-200/70 cursor-pointer">
                    <Redo2 className="h-3.5 w-3.5" />
                  </button>

                  <span className="h-4 w-px bg-slate-200 mx-1" />

                  <button type="button" onClick={() => execCmd("formatBlock", "p")} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer">
                    T Normal
                  </button>
                  <button type="button" onClick={() => execCmd("formatBlock", "h1")} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer">
                    H1 Heading
                  </button>
                  <button type="button" onClick={() => execCmd("formatBlock", "h2")} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer">
                    H2 Subhead
                  </button>

                  <span className="h-4 w-px bg-slate-200 mx-1" />

                  <button type="button" onClick={() => execCmd("bold")} title="Bold (Ctrl+B)" className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer">
                    <Bold className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => execCmd("italic")} title="Italic (Ctrl+I)" className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer">
                    <Italic className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => execCmd("underline")} title="Underline" className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer">
                    <Underline className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => execCmd("strikeThrough")} title="Strikethrough" className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer">
                    <Strikethrough className="h-3.5 w-3.5" />
                  </button>

                  <span className="h-4 w-px bg-slate-200 mx-1" />

                  <button type="button" onClick={() => execCmd("insertUnorderedList")} title="Bullet List" className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer">
                    <List className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => execCmd("insertOrderedList")} title="Numbered List" className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer">
                    <ListOrdered className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => execCmd("formatBlock", "blockquote")} title="Blockquote" className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer">
                    <Quote className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => execCmd("insertHorizontalRule")} title="Divider" className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer">
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={handleInsertLink} title="Insert Link" className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer">
                    <Link2 className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => execCmd("unlink")} title="Remove Link" className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer">
                    <Unlink className="h-3.5 w-3.5" />
                  </button>

                  <span className="h-4 w-px bg-slate-200 mx-1" />

                  <button type="button" onClick={() => execCmd("justifyLeft")} title="Align Left" className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer">
                    <AlignLeft className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => execCmd("justifyCenter")} title="Align Center" className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer">
                    <AlignCenter className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => execCmd("justifyRight")} title="Align Right" className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer">
                    <AlignRight className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => execCmd("removeFormat")} title="Clear Formatting" className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer">
                    <RemoveFormatting className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Editor Canvas */}
                {editorMode === "compose" ? (
                  <div className="relative">
                    {!plainText && (
                      <span className="pointer-events-none absolute left-5 top-5 text-sm text-slate-400">
                        Paste or write your article here. Bold text, bullet points, and headings will show up visually exactly as you paste them...
                      </span>
                    )}
                    <div
                      ref={composeRef}
                      contentEditable
                      suppressContentEditableWarning
                      onInput={(e) => setContent(e.currentTarget.innerHTML)}
                      className="min-h-[340px] max-h-[540px] overflow-y-auto p-5 text-sm sm:text-base text-slate-800 focus:outline-none leading-relaxed [&_h1]:text-2xl [&_h1]:font-extrabold [&_h1]:text-[#091e3e] [&_h1]:my-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#091e3e] [&_h2]:my-2.5 [&_p]:my-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:my-2 [&_blockquote]:border-l-4 [&_blockquote]:border-[#06a3da] [&_blockquote]:pl-4 [&_blockquote]:italic [&_a]:text-[#06a3da] [&_a]:underline"
                    />
                  </div>
                ) : (
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={15}
                    placeholder="Paste or write raw HTML code here..."
                    className="w-full min-h-[340px] bg-[#091e3e] text-slate-100 p-5 font-mono text-xs sm:text-sm focus:outline-none resize-y placeholder:text-slate-400"
                  />
                )}

                {/* Editor Footer Stats */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-4 py-2 text-[11px] text-slate-500">
                  <span>
                    <strong className="text-slate-700">{wordCount}</strong> words •{" "}
                    <strong className="text-slate-700">{charCount}</strong> characters • ~
                    <strong className="text-slate-700">{approxReadMin}</strong> min read
                  </span>
                  <span className="hidden sm:inline text-slate-400">
                    Highlight text to apply formatting • <kbd className="rounded border border-slate-200 bg-white px-1">Ctrl+B</kbd>{" "}
                    <kbd className="rounded border border-slate-200 bg-white px-1">Ctrl+I</kbd>
                  </span>
                </div>
              </div>
            </div>

            {/* Collapsible SEO & Featured Options */}
            <details className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
              <summary className="cursor-pointer text-xs font-bold uppercase tracking-wider text-slate-600">
                SEO Metadata &amp; Featured Placement
              </summary>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    SEO Title
                  </label>
                  <input
                    name="seoTitle"
                    value={seoTitle}
                    onChange={(e) => setSeoTitle(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    SEO Description
                  </label>
                  <input
                    name="seoDescription"
                    value={seoDescription}
                    onChange={(e) => setSeoDescription(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    name="isFeatured"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="h-4 w-4"
                  />
                  Feature this post at top of Blogs page
                </label>
              </div>
            </details>

            {/* Bottom Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => handleActionClick("DRAFT")}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#06a3da]/35 bg-white px-5 py-2.5 text-sm font-bold text-[#06a3da] hover:bg-[#eef9ff] disabled:opacity-60 cursor-pointer transition"
                >
                  <Save className="h-4 w-4" />
                  Save as Draft
                </button>
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => handleActionClick("PUBLISHED")}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#091e3e] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#06a3da] disabled:opacity-60 cursor-pointer transition"
                >
                  {isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  Publish Live
                </button>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
