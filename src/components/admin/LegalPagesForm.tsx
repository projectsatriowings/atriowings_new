"use client";

import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import { updateLegalPagesAction, type ActionResponse } from "@/app/actions/admin-cms";
import {
  DEFAULT_PRIVACY_POLICY,
  DEFAULT_TERMS_CONDITIONS,
  parseLegalDocument,
} from "@/lib/legal-content";
import { sanitizeBlogHtml } from "@/lib/sanitize-html";
import {
  AlertCircle,
  Bold,
  CheckCircle2,
  Code2,
  ExternalLink,
  Eye,
  FileEdit,
  Heading2,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Quote,
  RotateCcw,
  Save,
  Scale,
  ShieldCheck,
} from "lucide-react";

export interface LegalPagesData {
  privacyPolicyTitle: string;
  privacyPolicySubtitle: string;
  privacyPolicyUpdatedAt: string;
  privacyPolicyContent: string;
  termsTitle: string;
  termsSubtitle: string;
  termsUpdatedAt: string;
  termsContent: string;
}

interface RichLegalEditorPaneProps {
  titleName: string;
  subtitleName: string;
  updatedName: string;
  contentName: string;
  titleValue: string;
  subtitleValue: string;
  updatedValue: string;
  contentValue: string;
  onTitleChange: (val: string) => void;
  onSubtitleChange: (val: string) => void;
  onUpdatedChange: (val: string) => void;
  onContentChange: (val: string) => void;
  onResetDefault: () => void;
  liveHref: string;
  docLabel: string;
}

function RichLegalEditorPane({
  titleName,
  subtitleName,
  updatedName,
  contentName,
  titleValue,
  subtitleValue,
  updatedValue,
  contentValue,
  onTitleChange,
  onSubtitleChange,
  onUpdatedChange,
  onContentChange,
  onResetDefault,
  liveHref,
  docLabel,
}: RichLegalEditorPaneProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [editorMode, setEditorMode] = useState<"visual" | "source" | "preview">("visual");

  useEffect(() => {
    if (editorMode === "visual" && editorRef.current) {
      if (editorRef.current.innerHTML !== contentValue) {
        editorRef.current.innerHTML = contentValue;
      }
    }
  }, [editorMode, contentValue]);

  const syncFromEditor = () => {
    if (editorRef.current) {
      onContentChange(editorRef.current.innerHTML);
    }
  };

  const runCmd = (command: string, value?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    syncFromEditor();
  };

  const insertLink = () => {
    const url = window.prompt("Enter link URL (e.g. mailto:info@atriowings.in or https://...):", "https://");
    if (!url) return;
    runCmd("createLink", url);
  };

  const detected = useMemo(
    () => parseLegalDocument(contentValue, contentValue),
    [contentValue]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 border border-slate-200/80 px-4 py-3">
        <div className="text-xs text-slate-600">
          Use <strong>H2 Section</strong> headings inside the body to automatically create numbered interactive cards and Table of Contents links on{" "}
          <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-[#091e3e] border border-slate-200">
            {liveHref}
          </code>
          .
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onResetDefault}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-slate-300 hover:text-[#091e3e] transition cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Load Template
          </button>
          <a
            href={liveHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#06a3da]/30 bg-[#eef9ff] px-3 py-1.5 text-xs font-bold text-[#06a3da] hover:bg-[#06a3da] hover:text-white transition"
          >
            View Live {docLabel}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Header Fields */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            Page Title
          </label>
          <input
            name={titleName}
            value={titleValue}
            onChange={(e) => onTitleChange(e.target.value)}
            required
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            Last Updated Label
          </label>
          <input
            name={updatedName}
            value={updatedValue}
            onChange={(e) => onUpdatedChange(e.target.value)}
            placeholder="e.g. December 2026"
            required
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">
          Hero Subtitle / Summary
        </label>
        <textarea
          name={subtitleName}
          rows={2}
          value={subtitleValue}
          onChange={(e) => onSubtitleChange(e.target.value)}
          required
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
        />
      </div>

      {/* Live Section Chips Preview */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Detected Sections ({detected.sections.length}):
        </span>
        {detected.sections.map((sec) => (
          <span
            key={sec.id}
            className="inline-flex items-center gap-1 rounded-full bg-[#eef9ff] border border-[#06a3da]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#091e3e]"
          >
            <span className="text-[#06a3da] font-bold">{sec.number}</span>
            {sec.title}
          </span>
        ))}
      </div>

      {/* Rich Policy Content Editor */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <label className="block text-sm font-semibold text-slate-700">
            Policy Body Content
          </label>
          <div className="inline-flex rounded-lg bg-slate-100 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setEditorMode("visual")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition cursor-pointer ${
                editorMode === "visual"
                  ? "bg-white text-[#091e3e] shadow-xs"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <FileEdit className="h-3.5 w-3.5" />
              Visual Editor
            </button>
            <button
              type="button"
              onClick={() => setEditorMode("source")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition cursor-pointer ${
                editorMode === "source"
                  ? "bg-white text-[#091e3e] shadow-xs"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              HTML
            </button>
            <button
              type="button"
              onClick={() => setEditorMode("preview")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition cursor-pointer ${
                editorMode === "preview"
                  ? "bg-white text-[#091e3e] shadow-xs"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Preview
            </button>
          </div>
        </div>

        <input type="hidden" name={contentName} value={contentValue} />

        {editorMode === "visual" && (
          <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white focus-within:border-[#06a3da]">
            <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 px-3 py-2">
              <button
                type="button"
                onClick={() => runCmd("formatBlock", "<h2>")}
                title="Add Section Heading (H2)"
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#091e3e] bg-white border border-slate-200 hover:border-[#06a3da] hover:text-[#06a3da] cursor-pointer"
              >
                <Heading2 className="h-3.5 w-3.5" />
                Section H2
              </button>
              <button
                type="button"
                onClick={() => runCmd("formatBlock", "<p>")}
                title="Normal Paragraph"
                className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-white hover:text-[#091e3e] cursor-pointer"
              >
                Paragraph
              </button>
              <span className="mx-1 h-4 w-px bg-slate-300" />
              <button
                type="button"
                onClick={() => runCmd("bold")}
                title="Bold"
                className="rounded-lg p-1.5 text-slate-600 hover:bg-white hover:text-[#091e3e] cursor-pointer"
              >
                <Bold className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => runCmd("italic")}
                title="Italic"
                className="rounded-lg p-1.5 text-slate-600 hover:bg-white hover:text-[#091e3e] cursor-pointer"
              >
                <Italic className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => runCmd("insertUnorderedList")}
                title="Bullet List"
                className="rounded-lg p-1.5 text-slate-600 hover:bg-white hover:text-[#091e3e] cursor-pointer"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => runCmd("insertOrderedList")}
                title="Numbered List"
                className="rounded-lg p-1.5 text-slate-600 hover:bg-white hover:text-[#091e3e] cursor-pointer"
              >
                <ListOrdered className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => runCmd("formatBlock", "<blockquote>")}
                title="Callout Quote"
                className="rounded-lg p-1.5 text-slate-600 hover:bg-white hover:text-[#091e3e] cursor-pointer"
              >
                <Quote className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={insertLink}
                title="Insert Link"
                className="rounded-lg p-1.5 text-slate-600 hover:bg-white hover:text-[#091e3e] cursor-pointer"
              >
                <Link2 className="h-4 w-4" />
              </button>
            </div>

            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              onInput={syncFromEditor}
              onBlur={syncFromEditor}
              className="min-h-[340px] max-h-[540px] overflow-y-auto p-5 text-sm text-slate-700 leading-relaxed focus:outline-none [&_h2]:text-lg [&_h2]:font-extrabold [&_h2]:text-[#091e3e] [&_h2]:mt-5 [&_h2]:mb-2 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-2.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:my-2.5 [&_li]:mb-1.5 [&_a]:text-[#06a3da] [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-[#06a3da] [&_blockquote]:bg-[#eef9ff]/60 [&_blockquote]:px-3 [&_blockquote]:py-2"
            />
          </div>
        )}

        {editorMode === "source" && (
          <textarea
            rows={15}
            value={contentValue}
            onChange={(e) => onContentChange(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-sky-100 leading-relaxed focus:border-[#06a3da] focus:outline-none"
          />
        )}

        {editorMode === "preview" && (
          <div className="rounded-2xl border border-slate-200 bg-[#f8fbff] p-5 space-y-4 max-h-[540px] overflow-y-auto">
            {detected.introHtml && (
              <div
                className="rounded-2xl border border-[#06a3da]/20 bg-white p-4 text-sm text-slate-700 leading-relaxed [&_p]:mb-2 last:[&_p]:mb-0"
                dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(detected.introHtml) }}
              />
            )}
            {detected.sections.map((sec) => (
              <div key={sec.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#eef9ff] text-xs font-extrabold text-[#06a3da]">
                    {sec.number}
                  </span>
                  <h3 className="text-base font-extrabold text-[#091e3e]">{sec.title}</h3>
                </div>
                <div
                  className="text-sm text-slate-600 leading-relaxed [&_p]:mb-2.5 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-[#06a3da]"
                  dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(sec.bodyHtml) }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function LegalPagesForm({ initialData }: { initialData: LegalPagesData }) {
  const [activeTab, setActiveTab] = useState<"privacy" | "terms">("privacy");

  const [privacyTitle, setPrivacyTitle] = useState(initialData.privacyPolicyTitle);
  const [privacySubtitle, setPrivacySubtitle] = useState(initialData.privacyPolicySubtitle);
  const [privacyUpdatedAt, setPrivacyUpdatedAt] = useState(initialData.privacyPolicyUpdatedAt);
  const [privacyContent, setPrivacyContent] = useState(initialData.privacyPolicyContent);

  const [termsTitle, setTermsTitle] = useState(initialData.termsTitle);
  const [termsSubtitle, setTermsSubtitle] = useState(initialData.termsSubtitle);
  const [termsUpdatedAt, setTermsUpdatedAt] = useState(initialData.termsUpdatedAt);
  const [termsContent, setTermsContent] = useState(initialData.termsContent);

  const [state, action, isPending] = useActionState<ActionResponse | null, FormData>(
    updateLegalPagesAction,
    null
  );

  return (
    <form action={action} className="space-y-6">
      {state && (
        <div
          className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
            state.success
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          {state.success ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          <span>{state.message}</span>
        </div>
      )}

      {/* Document Tabs */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="inline-flex rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setActiveTab("privacy")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition cursor-pointer ${
                activeTab === "privacy"
                  ? "bg-[#091e3e] text-white shadow-sm"
                  : "text-slate-600 hover:text-[#091e3e]"
              }`}
            >
              <ShieldCheck className="h-4 w-4 text-[#38bdf8]" />
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("terms")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition cursor-pointer ${
                activeTab === "terms"
                  ? "bg-[#091e3e] text-white shadow-sm"
                  : "text-slate-600 hover:text-[#091e3e]"
              }`}
            >
              <Scale className="h-4 w-4 text-[#38bdf8]" />
              Terms &amp; Conditions
            </button>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0487b6] disabled:opacity-60 cursor-pointer shadow-sm"
          >
            {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save &amp; Publish Legal Pages
          </button>
        </div>

        {/* Keep both panels mounted so inputs submit together cleanly */}
        <div className={activeTab === "privacy" ? "block" : "hidden"}>
          <RichLegalEditorPane
            titleName="privacyPolicyTitle"
            subtitleName="privacyPolicySubtitle"
            updatedName="privacyPolicyUpdatedAt"
            contentName="privacyPolicyContent"
            titleValue={privacyTitle}
            subtitleValue={privacySubtitle}
            updatedValue={privacyUpdatedAt}
            contentValue={privacyContent}
            onTitleChange={setPrivacyTitle}
            onSubtitleChange={setPrivacySubtitle}
            onUpdatedChange={setPrivacyUpdatedAt}
            onContentChange={setPrivacyContent}
            onResetDefault={() => {
              setPrivacyTitle(DEFAULT_PRIVACY_POLICY.title);
              setPrivacySubtitle(DEFAULT_PRIVACY_POLICY.subtitle);
              setPrivacyUpdatedAt(DEFAULT_PRIVACY_POLICY.updatedAt);
              setPrivacyContent(DEFAULT_PRIVACY_POLICY.content);
            }}
            liveHref="/privacy"
            docLabel="Privacy Policy"
          />
        </div>

        <div className={activeTab === "terms" ? "block" : "hidden"}>
          <RichLegalEditorPane
            titleName="termsTitle"
            subtitleName="termsSubtitle"
            updatedName="termsUpdatedAt"
            contentName="termsContent"
            titleValue={termsTitle}
            subtitleValue={termsSubtitle}
            updatedValue={termsUpdatedAt}
            contentValue={termsContent}
            onTitleChange={setTermsTitle}
            onSubtitleChange={setTermsSubtitle}
            onUpdatedChange={setTermsUpdatedAt}
            onContentChange={setTermsContent}
            onResetDefault={() => {
              setTermsTitle(DEFAULT_TERMS_CONDITIONS.title);
              setTermsSubtitle(DEFAULT_TERMS_CONDITIONS.subtitle);
              setTermsUpdatedAt(DEFAULT_TERMS_CONDITIONS.updatedAt);
              setTermsContent(DEFAULT_TERMS_CONDITIONS.content);
            }}
            liveHref="/terms"
            docLabel="Terms & Conditions"
          />
        </div>
      </div>
    </form>
  );
}
