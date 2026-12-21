import React from 'react';
import { BookOpenCheck, ChevronDown, ChevronUp } from 'lucide-react';
import type { CardDetails } from '../types';
import { BidiText } from './BidiText';

interface CardDetailsPanelProps {
  details: CardDetails;
  open: boolean;
  onToggle: () => void;
}

export const CardDetailsPanel: React.FC<CardDetailsPanelProps> = ({
  details,
  open,
  onToggle,
}) => {
  const hasAnyField = Boolean(
    details.definition ||
      details.howItWorks ||
      details.investigate ||
      details.tools ||
      details.mitre ||
      details.mistakes ||
      (details.related && details.related.length > 0)
  );

  if (!hasAnyField) return null;

  return (
    <div dir="rtl" className="w-full rounded-2xl border border-[#19C3D6]/35 bg-[#071528]/80">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex min-h-[44px] w-full items-center justify-between gap-2 px-3.5 py-2.5 text-right text-xs font-bold text-[#19C3D6] transition active:scale-[0.99]"
      >
        <span className="flex items-center gap-2">
          <BookOpenCheck className="h-4 w-4 shrink-0" />
          <span>הרחבה מקצועית (הגדרה, חקירה, כלים וטעויות)</span>
        </span>
        {open ? (
          <ChevronUp className="h-4 w-4 shrink-0" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0" />
        )}
      </button>

      {open && (
        <div className="space-y-2.5 border-t border-slate-700/70 px-3.5 py-3 text-xs leading-relaxed text-slate-200">
          {details.definition && (
            <div>
              <span className="font-bold text-cyan-300">הגדרה: </span>
              <BidiText text={details.definition} />
            </div>
          )}
          {details.howItWorks && (
            <div>
              <span className="font-bold text-cyan-300">איך זה עובד: </span>
              <BidiText text={details.howItWorks} />
            </div>
          )}
          {details.investigate && (
            <div>
              <span className="font-bold text-emerald-300">זיהוי וחקירה: </span>
              <BidiText text={details.investigate} />
            </div>
          )}
          {details.tools && (
            <div>
              <div className="font-bold text-cyan-300">כלים ופקודות:</div>
              <div
                dir="ltr"
                className="mt-1 rounded-lg border border-slate-700/70 bg-[#0B1F3A] px-2.5 py-1.5 text-left font-mono text-[11px] text-slate-100"
              >
                {details.tools}
              </div>
            </div>
          )}
          {details.mitre && (
            <div>
              <span className="font-bold text-amber-300">MITRE ATT&amp;CK: </span>
              <span dir="ltr" className="font-mono text-[11px] text-amber-100">
                {details.mitre}
              </span>
            </div>
          )}
          {details.mistakes && (
            <div>
              <span className="font-bold text-red-300">טעויות נפוצות: </span>
              <BidiText text={details.mistakes} />
            </div>
          )}
          {details.related && details.related.length > 0 && (
            <div>
              <div className="mb-1 font-bold text-slate-400">נושאים קשורים:</div>
              <div className="flex flex-wrap gap-1.5">
                {details.related.map((item) => (
                  <span
                    key={item}
                    dir="ltr"
                    className="rounded-lg border border-slate-700/80 bg-[#11294B] px-2 py-0.5 text-[11px] font-medium text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
