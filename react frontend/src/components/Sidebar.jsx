import { FilePlus, FileText, Trash2 } from "lucide-react";

export default function Sidebar({ pages, activeId, onSelect, onAdd, onDelete }) {
  return (
    <aside className="w-60 h-screen bg-[#111111] border-r border-neutral-800 flex flex-col">

      {/* Header */}
      <div className="px-4 py-4 border-b border-neutral-800">
        <h1 className="font-semibold text-white text-sm tracking-wide">📝 My Notion</h1>
      </div>

      {/* Pages list */}
      <div className="flex-1 overflow-y-auto p-2">
        {pages.length === 0 && (
          <p className="text-xs text-neutral-600 text-center mt-6 px-4">
            No pages yet. Create one below.
          </p>
        )}
        {pages.map(page => (
          <div
            key={page.id}
            onClick={() => onSelect(page.id)}
            className={`group flex items-center justify-between px-3 py-2 rounded-md cursor-pointer text-sm transition-colors ${
              activeId === page.id
                ? "bg-neutral-700 text-white"
                : "text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200"
            }`}
          >
            <div className="flex items-center gap-2 truncate">
              <FileText size={14} className="shrink-0 text-neutral-500" />
              <span className="truncate">{page.title || "Untitled"}</span>
            </div>
            <button
              onClick={e => { e.stopPropagation(); onDelete(page.id); }}
              className="opacity-0 group-hover:opacity-100 text-neutral-600 hover:text-red-400 ml-2 transition-all shrink-0"
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}
      </div>

      {/* New page button */}
      <div className="p-3 border-t border-neutral-800">
        <button
          onClick={onAdd}
          className="w-full flex items-center gap-2 text-sm text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-md px-3 py-2 transition-colors"
        >
          <FilePlus size={15} />
          New Page
        </button>
      </div>

    </aside>
  );
}