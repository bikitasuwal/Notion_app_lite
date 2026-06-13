import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import { FileText } from "lucide-react";

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export default function App() {
  const [pages, setPages] = useState(() => {
    const saved = localStorage.getItem("notion_pages");
    return saved ? JSON.parse(saved) : [];
  });
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    localStorage.setItem("notion_pages", JSON.stringify(pages));
  }, [pages]);

  const activePage = pages.find(p => p.id === activeId) ?? null;

  const addPage = () => {
    const newPage = { id: generateId(), title: "", content: "" };
    setPages(prev => [...prev, newPage]);
    setActiveId(newPage.id);
  };

  const updatePage = (changes) => {
    setPages(prev => prev.map(p => p.id === activeId ? { ...p, ...changes } : p));
  };

  const deletePage = (id) => {
    setPages(prev => prev.filter(p => p.id !== id));
    if (activeId === id) setActiveId(null);
  };

  return (
    <div className="flex h-screen font-sans bg-[#191919] text-white">
      <Sidebar
        pages={pages}
        activeId={activeId}
        onSelect={setActiveId}
        onAdd={addPage}
        onDelete={deletePage}
      />

      {activePage ? (
        <main className="flex-1 overflow-y-auto px-24 py-16 max-w-4xl mx-auto w-full">
          <input
            className="w-full text-4xl font-bold text-white outline-none bg-transparent mb-6 placeholder-neutral-600"
            placeholder="Untitled"
            value={activePage.title}
            onChange={e => updatePage({ title: e.target.value })}
          />
          <textarea
            className="w-full text-neutral-300 text-base outline-none bg-transparent resize-none leading-relaxed placeholder-neutral-600 min-h-[70vh]"
            placeholder="Start writing..."
            value={activePage.content}
            onChange={e => updatePage({ content: e.target.value })}
          />
        </main>
      ) : (
        <main className="flex-1 flex flex-col items-center justify-center text-neutral-600">
          <FileText size={48} className="mb-4 text-neutral-700" />
          <p className="text-lg mb-2 text-neutral-400">No page selected</p>
          <p className="text-sm mb-6">Create a new page to get started</p>
          <button
            onClick={addPage}
            className="px-4 py-2 bg-neutral-700 hover:bg-neutral-600 text-white rounded-md text-sm transition-colors"
          >
            New Page
          </button>
        </main>
      )}
    </div>
  );
}