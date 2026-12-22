import React, { useMemo, useState } from 'react';
import { BookMarked, Filter, Search, Sparkles } from 'lucide-react';
import { WEB_ALL_CHEAT_ITEMS, WEB_MODULES, getWebModuleById } from '../data';

export const WebCheatSheetView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [highYieldOnly, setHighYieldOnly] = useState(false);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const item of WEB_ALL_CHEAT_ITEMS) {
      set.add(item.category);
    }
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WEB_ALL_CHEAT_ITEMS.filter((item) => {
      if (selectedModule !== 'all' && item.moduleId !== selectedModule) return false;
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (highYieldOnly && !item.highYield) return false;
      if (!q) return true;
      return (
        item.item.toLowerCase().includes(q) ||
        item.syntax.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.example?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [query, selectedModule, selectedCategory, highYieldOnly]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-white via-indigo-50/40 to-sky-50/50 p-5 sm:p-6 shadow-xs space-y-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800 border border-indigo-200 mb-2">
            <BookMarked className="h-3.5 w-3.5" />
            Quick Reference • {WEB_ALL_CHEAT_ITEMS.length} High-Yield Entries
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Web Development Cheat Sheet
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Search every HTML tag, CSS selector &amp; layout property, JavaScript method, DOM API,
            Web Storage command, JSON rule, and Fetch pattern across all 12 WEB1 modules.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search (e.g., flexbox, querySelector, localStorage, fetch, border-box, <label>)..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none shadow-2xs"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 shadow-2xs">
              <Filter className="h-3.5 w-3.5 text-slate-500" />
              <select
                value={selectedModule}
                onChange={(e) => setSelectedModule(e.target.value)}
                aria-label="Filter by WEB1 module"
                className="bg-transparent text-xs sm:text-sm text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="all">All Modules (01–12)</option>
                {WEB_MODULES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.number}: {m.title.replace(/^\d+\s*·\s*/, '')}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by category"
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-800 focus:border-indigo-500 focus:outline-none shadow-2xs cursor-pointer"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setHighYieldOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                highYieldOnly
                  ? 'bg-amber-500 text-white border-amber-500 shadow-2xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-amber-400 hover:bg-amber-50'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              High-Yield Only
            </button>
          </div>
        </div>
      </div>

      {/* Entries Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
          No cheat sheet entries matched &ldquo;{query}&rdquo;. Clear filters or try another term.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filtered.map((item) => {
            const mod = getWebModuleById(item.moduleId);
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-2xs hover:border-indigo-300 transition space-y-2.5"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700 border border-indigo-200">
                        {item.category}
                      </span>
                      {mod && (
                        <span className="text-[11px] font-medium text-slate-500">
                          Module {mod.number}
                        </span>
                      )}
                    </div>
                    {item.highYield && (
                      <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-800 border border-amber-300">
                        Exam High-Yield
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-slate-900">{item.item}</h3>

                  <div className="rounded-lg bg-slate-950 px-3 py-2 font-mono text-xs text-sky-300 overflow-x-auto border border-slate-800">
                    {item.syntax}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {item.example && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-[11px] text-slate-700 overflow-x-auto">
                    <span className="font-sans font-semibold text-slate-500 mr-1.5">Example:</span>
                    {item.example}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
