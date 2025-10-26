import  { useEffect, useMemo, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Note } from "../types";
import Header from "../components/Header";
import NoteList from "../components/NoteList";
import NoteEditor from "../components/NoteEditor";
import ConfirmDialog from "../components/ConfirmDialog";

export default function Home() {
  const [notes, setNotes] = useLocalStorage<Note[]>("quicknote.notes", []);
  const [search, setSearch] = useState("");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<Note | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [dark, setDark] = useLocalStorage<boolean>("quicknote.dark", false);
  const [sort, setSort] = useLocalStorage<"newest" | "oldest">("quicknote.sort", "newest");

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let out = notes.filter((n) => {
      const inTag = activeTag ? n.tags.includes(activeTag) : true;
      const match = !q || (n.title + " " + n.content).toLowerCase().includes(q);
      return inTag && match;
    });

    out.sort((a, b) => {
      const da = new Date(a.createdAt).getTime();
      const db = new Date(b.createdAt).getTime();
      return sort === "newest" ? db - da : da - db;
    });

    return out;
  }, [notes, search, activeTag, sort]);

  function openNew() {
    setEditing(null);
    setEditorOpen(true);
  }

  function openEdit(n: Note) {
    setEditing(n);
    setEditorOpen(true);
  }

  function handleSave(n: Note) {
    setNotes((prev) => {
      const idx = prev.findIndex((p) => p.id === n.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = n;
        return copy;
      }
      return [n, ...prev];
    });
  }

  function handleDeleteRequest(id: string) {
    setDeleteId(id);
    setConfirmOpen(true);
  }

  function handleConfirmDelete() {
    if (!deleteId) return;
    setNotes((prev) => prev.filter((p) => p.id !== deleteId));
    setDeleteId(null);
    setConfirmOpen(false);
  }

  function toggleTagFilter(tag: string) {
    setActiveTag((t) => (t === tag ? null : tag));
  }

  function exportNotes() {
    const blob = new Blob([JSON.stringify(notes, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "quicknote-export.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  const allTags = useMemo(() => Array.from(new Set(notes.flatMap((n) => n.tags))), [notes]);

  return (
    <div className={`min-h-screen bg-gray-50 ${dark && "bg-gray-900 text-gray-100"} text-gray-900`}>
      <div className="mx-auto max-w-7xl">
        <Header
          dark={dark}
          onToggleDark={() => setDark((d) => !d)}
          search={search}
          onSearchChange={setSearch}
          sort={sort}
          onSortChange={setSort}
        />

        <div className="px-4 py-6 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
          {/* SIDEBAR */}
          <aside className="space-y-6">
            <button
              onClick={openNew}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Create Note
            </button>

            {/* Tags */}
            <div>
              <h4
                className={`text-xs font-bold uppercase tracking-wider mb-3 ${dark ? "text-gray-400" : "text-gray-500"}`}
              >
                Filter by Tag
              </h4>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveTag(null)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                    activeTag === null
                      ? "bg-blue-600 text-white shadow-md"
                      : dark
                      ? "bg-gray-800 text-gray-200 border border-gray-700 hover:border-blue-400"
                      : "bg-white text-gray-700 border border-gray-200 hover:border-blue-400"
                  }`}
                >
                  All ({notes.length})
                </button>

                {allTags.map((t) => (
                  <button
                    key={t}
                    onClick={() => toggleTagFilter(t)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                      activeTag === t
                        ? "bg-blue-600 text-white shadow-md"
                        : dark
                        ? "bg-gray-800 text-gray-200 border border-gray-700 hover:border-blue-400"
                        : "bg-white text-gray-700 border border-gray-200 hover:border-blue-400"
                    }`}
                  >
                    #{t}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className={`flex gap-2 pt-4 border-t ${dark ? "border-gray-700" : "border-gray-200"}`}>
              <button
                onClick={exportNotes}
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg border transition-colors ${
                  dark
                    ? "border-gray-700 text-gray-200 hover:bg-gray-800"
                    : "border-gray-200 text-gray-700 hover:bg-gray-100"
                }`}
              >
                Export
              </button>

              <button
                onClick={() => {
                  setSearch("");
                  setActiveTag(null);
                }}
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg border transition-colors ${
                  dark
                    ? "border-gray-700 text-gray-200 hover:bg-gray-800"
                    : "border-gray-200 text-gray-700 hover:bg-gray-100"
                }`}
              >
                Reset
              </button>
            </div>
          </aside>

          {/* MAIN */}
          <main>
            <NoteList
              notes={filtered}
              onOpen={openEdit}
              onDelete={handleDeleteRequest}
              onToggleTagFilter={toggleTagFilter}
              dark={dark}
            />
          </main>
        </div>

        <NoteEditor open={editorOpen} note={editing} onClose={() => setEditorOpen(false)} onSave={handleSave} dark={dark} />
        <ConfirmDialog
          dark={dark}
          open={confirmOpen}
          message="Delete this note?"
          onConfirm={handleConfirmDelete}
          onCancel={() => setConfirmOpen(false)}
        />
      </div>

      {/* Floating button */}
      <button
        onClick={openNew}
        aria-label="New note"
        className="fixed right-6 bottom-6 lg:hidden w-14 h-14 rounded-full shadow-xl bg-linear-to-r from-blue-600 to-purple-600 text-white hover:scale-110 transition-transform flex items-center justify-center"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  );
}
