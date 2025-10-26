import TagPill from "./TagPill";
import type { Note } from "../types";

type NoteListProps = {
  notes: Note[];
  onOpen: (note: Note) => void;
  onDelete: (id: string) => void;
  onToggleTagFilter: (tag: string) => void;
  dark: boolean; 
};

export default function NoteList({
  notes,
  onOpen,
  onDelete,
  onToggleTagFilter,
  dark,
}: NoteListProps) {
  if (notes.length === 0) {
    return (
      <div
        className={`flex flex-col items-center justify-center min-h-[400px] p-8 ${
          dark ? "bg-gray-900 text-gray-100" : "bg-white text-gray-900"
        }`}
      >
        <div className="relative mb-6">
          <div
            className={`absolute inset-0 rounded-full blur-2xl opacity-20 animate-pulse ${
              dark ? "bg-linear-to-r from-blue-600 to-purple-600/60" : "bg-linear-to-r from-blue-400 to-purple-500"
            }`}
          />
          <div
            className={`relative w-32 h-32 rounded-2xl flex items-center justify-center backdrop-blur-sm border p-0 ${
              dark
                ? "bg-linear-to-br from-blue-500/20 to-purple-500/20 border-gray-700"
                : "bg-linear-to-br from-blue-500/10 to-purple-500/10 border-gray-200"
            }`}
          >
            <svg className={`w-16 h-16 ${dark ? "text-blue-300" : "text-blue-500"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        </div>

        <h3 className={`text-2xl font-bold mb-2 ${dark ? "text-gray-100" : "text-gray-800"}`}>Your canvas awaits</h3>
        <p className={`${dark ? "text-gray-400" : "text-gray-500"}`}>Start capturing your thoughts and ideas</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {notes.map((note) => (
          <article
            key={note.id}
            className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 flex flex-col
              ${dark ? "bg-gray-800 border-gray-700 hover:shadow-2xl hover:shadow-blue-500/20" : "bg-white to-gray-50 border-gray-200 hover:shadow-2xl hover:shadow-blue-500/10"}
            `}
          >
            {/* subtle overlay pulse on hover */}
            <div
              className={`absolute inset-0 transition-all duration-300 ${
                dark
                  ? "group-hover:bg-linear-to-br group-hover:from-blue-500/5 group-hover:to-purple-500/5"
                  : "group-hover:bg-linear-to-br group-hover:from-blue-500/5 group-hover:to-purple-500/5"
              }`}
              aria-hidden
            />

            <div onClick={() => onOpen(note)} className="relative flex-1 p-5 cursor-pointer">
              <div className="flex items-start gap-3 mb-3">
                <div
                  className={`w-1 h-12 rounded-full opacity-50 group-hover:opacity-100 group-hover:h-16 transition-all duration-300 ${
                    dark ? "bg-linear-to-b from-blue-400 to-purple-500" : "bg-linear-to-b from-blue-500 to-purple-500"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <h3
                    className={`font-bold text-lg md:text-xl line-clamp-2 mb-1 transition-colors ${
                      dark ? "text-white group-hover:text-blue-300" : "text-gray-900 group-hover:text-blue-600"
                    }`}
                  >
                    {note.title || "Untitled"}
                  </h3>
                </div>
              </div>

              <p className={`text-sm line-clamp-4 leading-relaxed pl-4 ${dark ? "text-gray-300" : "text-gray-600"}`}>
                {note.content.slice(0, 180)}
                {note.content.length > 180 ? "..." : ""}
              </p>
            </div>

            <div className="relative px-5 pb-5">
              {note.tags.length > 0 && (
                <div className="flex gap-2 flex-wrap mb-4">
                  {note.tags.slice(0, 3).map((t) => (
                    <button key={t} onClick={() => onToggleTagFilter(t)} className="transform hover:scale-110 transition-transform">
                      <TagPill tag={t} dark={dark} />
                    </button>
                  ))}
                  {note.tags.length > 3 && <span className={`${dark ? "text-gray-400" : "text-gray-500"} text-xs px-2 py-1`}>+{note.tags.length - 3}</span>}
                </div>
              )}

              <div className={`flex items-center justify-between gap-3 pt-3 border-t ${dark ? "border-gray-700/70" : "border-gray-200/50"}`}>
                <div className="flex items-center gap-2">
                  <svg className={`w-4 h-4 ${dark ? "text-gray-400" : "text-gray-400"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <time className={`${dark ? "text-gray-400" : "text-gray-500"} text-xs font-medium`}>
                    {new Date(note.updatedAt || note.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                </div>

                <button
                  className={`group/btn relative overflow-hidden rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    dark ? "text-gray-300 hover:text-red-400" : "text-gray-600 hover:text-red-600"
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(note.id);
                  }}
                  aria-label="Delete note"
                >
                  <span className="relative z-10 flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                  </span>

                  <div
                    className={`absolute inset-0 transform origin-left transition-transform ${
                      dark ? "bg-red-900/20 scale-x-0 group-hover/btn:scale-x-100" : "bg-red-50 scale-x-0 group-hover/btn:scale-x-100"
                    }`}
                    aria-hidden
                  />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
