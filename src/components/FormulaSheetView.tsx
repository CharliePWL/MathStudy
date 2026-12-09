import React, { useMemo, useState } from 'react';
import { Filter, Search, Sigma, Sparkles } from 'lucide-react';
import { ALL_FORMULAS, SESSIONS, getSessionById } from '../data/sessions';
import { KatexBlock } from './MathText';

export const FormulaSheetView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedSession, setSelectedSession] = useState<string>('all');
  const [highYieldOnly, setHighYieldOnly] = useState<boolean>(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_FORMULAS.filter((f) => {
      if (selectedSession !== 'all' && f.sessionId !== selectedSession) return false;
      if (highYieldOnly && !f.highYield) return false;
      if (!q) return true;
      const sess = getSessionById(f.sessionId);
      return (
        f.title.toLowerCase().includes(q) ||
        f.latex.toLowerCase().includes(q) ||
        (f.note?.toLowerCase().includes(q) ?? false) ||
        (sess?.title.toLowerCase().includes(q) ?? false)
      );
    });
  }, [query, selectedSession, highYieldOnly]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-white via-indigo-50/40 to-purple-50/50 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-800 border border-purple-200 mb-2">
              <Sigma className="h-3.5 w-3.5" />
              Master Reference • {ALL_FORMULAS.length} Formulas
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Master Formula Sheet</h1>
            <p className="mt-1 text-sm text-slate-600">
              Every formula across Sessions 01–12 in one searchable, plain-English reference sheet.
            </p>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search formulas (e.g., Bayes, determinant, quotient, entropy, ddof)..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none shadow-2xs"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 shadow-2xs">
              <Filter className="h-3.5 w-3.5 text-slate-500" />
              <select
                value={selectedSession}
                onChange={(e) => setSelectedSession(e.target.value)}
                className="bg-transparent text-xs sm:text-sm text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="all">All Sessions (01–12)</option>
                {SESSIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    S{s.number}: {s.title}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setHighYieldOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold border transition cursor-pointer ${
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

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
          No formulas match &ldquo;{query}&rdquo;. Try clearing filters or searching another keyword.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filtered.map((f) => {
            const sess = getSessionById(f.sessionId);
            return (
              <div
                key={f.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 hover:border-indigo-300 shadow-2xs transition"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold text-indigo-600">
                      Session {sess?.number}: {sess?.title}
                    </span>
                    {f.highYield && (
                      <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-800 border border-amber-300">
                        High Yield
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 mb-2">{f.title}</h3>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 overflow-x-auto text-slate-900">
                    <KatexBlock latex={f.latex} display />
                  </div>
                </div>
                {f.note && (
                  <p className="mt-2.5 text-xs text-slate-600 border-t border-slate-100 pt-2">
                    {f.note}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
