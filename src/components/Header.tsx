type HeaderProps = {
  dark: boolean;
  onToggleDark: () => void;
  search: string;
  onSearchChange: (s: string) => void;
  sort: "newest" | "oldest";
  onSortChange: (s: "newest" | "oldest") => void;
};

export default function Header({
  dark,
  onToggleDark,
  search,
  onSearchChange,
  sort,
  onSortChange,
}: HeaderProps) {
  return (
    <header
      className={`flex flex-col gap-4 p-4 md:p-6 border-b transition-all ${
        dark
          ? "bg-linear-to-r from-gray-900 to-gray-800 border-gray-700"
          : "bg-linear-to-r from-gray-50 to-gray-100 border-gray-200"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        {/* Logo + title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-lg">Q</span>
          </div>

          <div>
            <h1 className="text-lg md:text-2xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              QuickNote
            </h1>
            <p
              className={`text-xs hidden sm:block ${
                dark ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Minimal • Local • Secure
            </p>
          </div>
        </div>

        {/* Controls (sort + toggle theme) */}
        <div className="flex items-center gap-2">
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as any)}
            className={`rounded-lg border-2 px-2 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all shadow-sm ${
              dark
                ? "border-gray-700 bg-gray-800 text-gray-200"
                : "border-gray-200 bg-white text-gray-800"
            }`}
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>

          <button
            onClick={onToggleDark}
            aria-label="toggle dark mode"
            className={`rounded-lg border-2 px-3 py-2 text-sm hover:transition-all shadow-sm ${
              dark
                ? "border-gray-700 bg-gray-800 text-gray-200 hover:bg-gray-700"
                : "border-gray-200 bg-white text-gray-800 hover:bg-gray-50"
            }`}
          >
            {dark ? "☀️" : "🌙"}
            <span className="hidden sm:inline ml-1">
              {dark ? "Light" : "Dark"}
            </span>
          </button>
        </div>
      </div>

      {/* Search bar */}
      <div className="w-full">
        <div className="relative">
          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search notes..."
            className={`w-full rounded-lg border-2 px-4 py-2.5 pl-10 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:outline-none transition-all shadow-sm ${
              dark
                ? "border-gray-700 bg-gray-800 text-gray-100 placeholder-gray-400"
                : "border-gray-200 bg-white text-gray-800 placeholder-gray-500"
            }`}
          />
          <svg
            className="absolute left-3 top-3 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>
    </header>
  );
}
