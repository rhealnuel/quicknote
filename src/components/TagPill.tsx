export default function TagPill({
    tag,
    onRemove,
    dark,
}: {
    tag: string;
    onRemove?: (t: string) => void;
    dark: boolean;
}) {
    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border transition-colors duration-200
        ${dark
                    ? "bg-gray-800 border-gray-700 text-gray-200 hover:border-blue-400"
                    : "bg-gray-50 border-gray-200 text-gray-700 hover:border-blue-400"
                }`}
        >
            <span className="truncate">{tag}</span>
            {onRemove && (
                <button
                    onClick={() => onRemove(tag)}
                    aria-label={`remove ${tag}`}
                    className={`ml-1 rounded-full w-4 h-4 flex items-center justify-center transition-colors
            ${dark ? "hover:bg-gray-700 text-gray-400" : "hover:bg-gray-200 text-gray-500"}`}
                >
                    ×
                </button>
            )}
        </span>
    );
}
