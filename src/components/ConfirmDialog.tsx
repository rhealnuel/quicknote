export default function ConfirmDialog({ open, message, onConfirm, onCancel, dark }: { open: boolean; message: string; onConfirm: () => void; onCancel: () => void; dark: boolean}) {
    if (!open) return null;
    return (
       <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div
        className={`w-full max-w-sm rounded-2xl p-6 shadow-xl border transition-all ${
          dark
            ? "bg-gray-900 border-gray-700 text-gray-100"
            : "bg-white border-gray-200 text-gray-800"
        }`}
      >
        <p className="mb-6 text-sm sm:text-base font-medium text-center">{message}</p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
              dark
                ? "border-gray-700 text-gray-200 hover:bg-gray-800"
                : "border-gray-300 text-gray-700 hover:bg-gray-100"
            }`}
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium text-sm transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
    );
}