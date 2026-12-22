import React, { useId, useMemo, useState } from 'react';
import { BookMarked, Filter, Search, Sparkles } from 'lucide-react';
import { WEB_ALL_CHEAT_ITEMS, WEB_MODULES, getWebModuleById } from '../data';

export const WebCheatSheetView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [highYieldOnly, setHighYieldOnly] = useState(false);

  const searchId = useId();
  const moduleSelectId = useId();
  const categorySelectId = useId();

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
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 border border-indigo-200 mb-2">
            <BookMarked className="h-3.5 w-3.5" />
            Quick Reference • {WEB_ALL_CHEAT_ITEMS.length} High-Yield Entries
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Web Development Cheat Sheet
          </h1>
          <p className="mt-1 text-sm sm:text-base text-slate-600">
            Search every HTML tag, CSS selector &amp; layout property, JavaScript method, DOM API,
            Web Storage command, JSON rule, and Fetch pattern across all 12 WEB1 modules.
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <label htmlFor={searchId} className="sr-only">
              Search cheat sheet
            </label>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id={searchId}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search (e.g., flexbox, querySelector, localStorage, fetch, border-box, <label>)..."
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2">
              <label htmlFor={moduleSelectId} className="sr-only">
                Filter by module
              </label>
              <Filter className="h-3.5 w-3.5 text-slate-500" />
              <select
                id={moduleSelectId}
                value={selectedModule}
                onChange={(e) => setSelectedModule(e.target.value)}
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

            <div>
              <label htmlFor={categorySelectId} className="sr-only">
                Filter by category
              </label>
              <select
                id={categorySelectId}
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-800 focus:border-indigo-500 focus:outline-none cursor-pointer"
              >
                <option value="all">All Categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setHighYieldOnly((v) => !v)}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold border transition cursor-pointer ${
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

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">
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
                      <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700 border border-indigo-200">
                        {item.category}
                      </span>
                      {mod && (
                        <span className="text-xs font-medium text-slate-500">
                          Module {mod.number}
                        </span>
                      )}
                    </div>
                    {item.highYield && (
                      <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800 border border-amber-200">
                        High Yield
                      </span>
                    )}
                  </div>

                  <h2 className="text-base font-bold text-slate-900">{item.item}</h2>

                  <div className="rounded-lg bg-slate-50 px-3 py-2 font-mono text-xs text-indigo-800 overflow-x-auto border border-slate-200">
                    {item.syntax}
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">{item.description}</p>
                </div>

                {item.example && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 font-mono text-xs text-slate-700 overflow-x-auto">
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
