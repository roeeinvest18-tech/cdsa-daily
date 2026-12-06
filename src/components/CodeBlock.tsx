import React from 'react';

interface CodeBlockProps {
  snippet: string;
  fillValue?: string;
  status?: 'idle' | 'correct' | 'wrong';
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  snippet,
  fillValue,
  status = 'idle',
}) => {
  const parts = snippet.split(/(_{3,})/);
  const hasBlank = parts.length > 1;

  const blankColors =
    status === 'correct'
      ? 'border-[#10B981] bg-[#10B981]/20 text-[#10B981]'
      : status === 'wrong'
        ? 'border-[#EF4444] bg-[#EF4444]/20 text-[#EF4444]'
        : fillValue
          ? 'border-[#19C3D6] bg-[#19C3D6]/20 text-[#19C3D6]'
          : 'border-[#19C3D6]/60 bg-[#19C3D6]/10 text-[#19C3D6]/70';

  return (
    <div
      dir="ltr"
      className="w-full overflow-x-auto rounded-xl border border-slate-700/70 bg-[#071528] px-3.5 py-3 text-left shadow-inner"
    >
      <pre className="m-0 whitespace-pre-wrap break-all font-mono text-[13px] leading-relaxed text-cyan-100">
        {hasBlank ? (
          parts.map((part, idx) => {
            if (/^_{3,}$/.test(part)) {
              const display =
                fillValue && fillValue.trim().length > 0 ? fillValue : '_____';
              return (
                <span
                  key={idx}
                  className={`mx-0.5 inline-block rounded-md border px-2 py-0.5 font-bold transition-colors ${blankColors}`}
                >
                  {display}
                </span>
              );
            }
            return <span key={idx}>{part}</span>;
          })
        ) : (
          <span>{snippet}</span>
        )}
      </pre>
    </div>
  );
};
