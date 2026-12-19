import React, { useMemo, useState } from 'react';
import { Search, X, Copy, Check, BookMarked } from 'lucide-react';
import type { CheatSheetCategory, CheatSheetEntry } from '../types';
import { BidiText } from './BidiText';

interface CheatSheetViewProps {
  categories: CheatSheetCategory[];
  entries: CheatSheetEntry[];
}

export const CheatSheetView: React.FC<CheatSheetViewProps> = ({
  categories,
  entries,
}) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<
    CheatSheetCategory | 'all'
  >('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (activeCategory !== 'all' && entry.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.command.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [entries, activeCategory, query]);

  const handleCopy = async (entry: CheatSheetEntry) => {
    try {
      await navigator.clipboard.writeText(entry.command);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = entry.command;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // Ignore copy fallback errors
      }
      document.body.removeChild(ta);
    }
    setCopiedId(entry.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === entry.id ? null : prev));
    }, 1800);
  };

  return (
    <section dir="rtl" className="mt-3 space-y-3.5">
      {/* Header + Search */}
      <div className="rounded-2xl border border-[#19C3D6]/30 bg-[#11294B] p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookMarked className="h-5 w-5 text-[#19C3D6]" />
            <h2 className="text-base font-bold text-white">
              שליף אופליין — פקודות ו-Event IDs
            </h2>
          </div>
          <span className="shrink-0 rounded-lg border border-slate-700 bg-[#0B1F3A] px-2.5 py-1 font-mono text-xs font-semibold text-cyan-200">
            {filtered.length}/{entries.length}
          </span>
        </div>

        <div className="relative mt-3">
          <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="חפש Event ID, פקודה, SPL, KQL, Sysmon, Linux..."
            aria-label="חפש בשליף האופליין"
            className="min-h-[48px] w-full rounded-xl border border-slate-700/80 bg-[#071528] pr-10 pl-12 text-sm text-white placeholder-slate-400 focus:border-[#19C3D6] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="נקה חיפוש"
              className="absolute top-1/2 left-1 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-slate-300 transition active:scale-95"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category Filter Chips */}
        <div className="topic-scrollbar mt-3 flex gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`min-h-[44px] shrink-0 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
              activeCategory === 'all'
                ? 'border-[#19C3D6] bg-[#19C3D6] text-[#0B1F3A]'
                : 'border-slate-700/80 bg-[#0B1F3A] text-slate-200'
            }`}
          >
            הכל ({entries.length})
          </button>
          {categories.map((cat) => {
            const count = entries.filter((e) => e.category === cat).length;
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                dir="ltr"
                onClick={() => setActiveCategory(active ? 'all' : cat)}
                className={`min-h-[44px] shrink-0 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-[#19C3D6] bg-[#19C3D6]/20 text-[#19C3D6]'
                    : 'border-slate-700/80 bg-[#0B1F3A] text-slate-200'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-700/70 bg-[#11294B] p-6 text-center text-sm text-slate-300">
          לא נמצאו תוצאות עבור החיפוש. נסה מילת מפתח קצרה יותר או בחר קטגוריה אחרת.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {filtered.map((entry) => {
            const isCopied = copiedId === entry.id;
            return (
              <article
                key={entry.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-700/70 bg-[#11294B] p-3.5 shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span
                        dir="ltr"
                        className="inline-block rounded-md border border-[#19C3D6]/35 bg-[#19C3D6]/10 px-2 py-0.5 text-[11px] font-semibold text-[#19C3D6]"
                      >
                        {entry.category}
                      </span>
                      <h3
                        dir="ltr"
                        className="mt-1.5 text-left text-sm font-bold leading-snug text-white"
                      >
                        {entry.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(entry)}
                      aria-label={`Copy ${entry.title}`}
                      className={`flex min-h-[44px] min-w-[78px] shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition active:scale-95 ${
                        isCopied
                          ? 'border-[#10B981]/60 bg-[#10B981]/20 text-[#10B981]'
                          : 'border-slate-600/80 bg-[#0B1F3A] text-slate-200'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>הועתק</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#19C3D6]" />
                          <span>העתק</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre
                    dir="ltr"
                    className="mt-2.5 overflow-x-auto rounded-xl border border-slate-700/70 bg-[#071528] p-2.5 text-left font-mono text-xs leading-relaxed whitespace-pre-wrap break-words text-cyan-100"
                  >
                    {entry.command}
                  </pre>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    <BidiText text={entry.summary} />
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
