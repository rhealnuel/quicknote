import { useEffect, useState } from "react";
import type { Note, Tag } from "../types";
import TagPill from "./TagPill";

type Props = {
  note?: Note | null;
  open: boolean;
  onClose: () => void;
  onSave: (n: Note) => void;
  dark: boolean; // pass parent dark state
};

export default function NoteEditor({ note, open, onClose, onSave, dark }: Props) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tagsStr, setTagsStr] = useState("");

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setTagsStr(note.tags.join(", "));
    } else {
      setTitle("");
      setContent("");
      setTagsStr("");
    }
  }, [note, open]);

  if (!open) return null;

  function parseTags(s: string): Tag[] {
    return s
      .split(/[,;\n]/)
      .map((t) => t.trim())
      .filter(Boolean);
  }

  function handleSave() {
    const tags = parseTags(tagsStr);
    const now = new Date().toISOString();
    const n: Note = note
      ? { ...note, title, content, tags, updatedAt: now }
      : { id: crypto.randomUUID(), title, content, tags, createdAt: now };

    onSave(n);
    onClose();
  }

  return (
   <div
  className="fixed inset-0 z-40 flex items-center justify-center p-4"
  aria-modal="true"
  role="dialog"
>
  {/* Backdrop */}
  <div
    className={`absolute inset-0 backdrop-blur-sm transition-opacity duration-300 ${
      dark ? "bg-black/70" : "bg-black/40"
    }`}
    onClick={onClose}
  />

  {/* Modal Content */}
  <div
    className={`relative w-full max-w-2xl rounded-2xl shadow-2xl border p-6 transition-all duration-300 transform scale-100 ${
      dark
        ? "bg-gray-900 text-gray-100 border-gray-800"
        : "bg-white text-gray-900 border-gray-200"
    }`}
    style={{ zIndex: 1 }}
  >
    {/* Header */}
    <div className="flex items-center justify-between border-b pb-3 mb-4">
      <h2
        className={`text-xl font-semibold tracking-tight ${
          dark ? "text-gray-100" : "text-gray-900"
        }`}
      >
        {note ? "Edit Note" : "New Note"}
      </h2>

      <div className="flex gap-2">
        <button
          onClick={onClose}
          className={`rounded-lg px-4 py-2 text-sm font-medium border transition-all duration-200 ${
            dark
              ? "border-gray-700 bg-gray-800 text-gray-300 hover:bg-gray-800/80"
              : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          }`}
        >
          Cancel
        </button>

        <button
          onClick={handleSave}
          className="rounded-lg bg-linear-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
        >
          Save
        </button>
      </div>
    </div>

    {/* Inputs */}
    <div className="space-y-4">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Note title"
        className={`w-full rounded-lg border px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all ${
          dark
            ? "border-gray-700 bg-gray-800 text-gray-100 placeholder-gray-400"
            : "border-gray-300 bg-white text-gray-900 placeholder-gray-400"
        }`}
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={8}
        placeholder="Write your thoughts here..."
        className={`w-full rounded-lg border px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all resize-none ${
          dark
            ? "border-gray-700 bg-gray-800 text-gray-100 placeholder-gray-400"
            : "border-gray-300 bg-white text-gray-900 placeholder-gray-400"
        }`}
      />

      <input
        value={tagsStr}
        onChange={(e) => setTagsStr(e.target.value)}
        placeholder="Tags (comma separated)"
        className={`w-full rounded-lg border px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all ${
          dark
            ? "border-gray-700 bg-gray-800 text-gray-100 placeholder-gray-400"
            : "border-gray-300 bg-white text-gray-900 placeholder-gray-400"
        }`}
      />

      {/* Tags preview */}
      <div className="flex gap-2 flex-wrap mt-2">
        {parseTags(tagsStr).map((t) => (
          <TagPill key={t} tag={t} dark={dark} />
        ))}
      </div>
    </div>
  </div>
</div>

  );
}
