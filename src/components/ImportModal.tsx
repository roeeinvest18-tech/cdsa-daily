import React, { useState } from 'react';
import {
  X,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Upload,
  Copy,
  Check,
  Save,
} from 'lucide-react';
import type { CardPack } from '../types';
import {
  validatePackJson,
  type PackValidationResult,
} from '../engine/schema';

interface ImportModalProps {
  existingCardIds: Set<string>;
  onSavePack: (pack: CardPack) => Promise<{ added: number; updated: number }>;
  onClose: () => void;
}

const EXAMPLE_SCHEMA_JSON = `{
  "pack_id": "ad-recon-01",
  "pack_title": "AD Recon & Responder",
  "cards": [
    {
      "id": "win-4625-spray",
      "topic": "Windows Event IDs & Sysmon",
      "type": "mcq",
      "question": "איזה שילוב מעיד על Password Spraying ולא על Brute Force רגיל?",
      "code_snippet": "EventCode=4625 | bin span=15m _time | stats dc(user) as dc_user by src",
      "options": [
        "dc_user גבוה מאותה כתובת IP בחלון זמן קצר",
        "עשרות כשלונות על אותו משתמש בודד תוך שנייה",
        "Event ID 4624 עם Logon Type 2",
        "שינוי בערך Registry Run"
      ],
      "answer": "dc_user גבוה מאותה כתובת IP בחלון זמן קצר",
      "explanation": "ב-Password Spraying התוקף מנסה סיסמה אחת על משתמשים רבים כדי לעקוף נעילת חשבון, לכן dc(user) מזנק."
    }
  ]
}`;

export const ImportModal: React.FC<ImportModalProps> = ({
  existingCardIds,
  onSavePack,
  onClose,
}) => {
  const [rawJson, setRawJson] = useState('');
  const [showHelp, setShowHelp] = useState(false);
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [validation, setValidation] = useState<PackValidationResult | null>(
    null
  );
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const handleValidate = () => {
    setSavedMsg(null);
    const result = validatePackJson(rawJson, existingCardIds);
    setValidation(result);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setRawJson(text);
    setValidation(validatePackJson(text, existingCardIds));
    setSavedMsg(null);
  };

  const handleCopyExample = async () => {
    try {
      await navigator.clipboard.writeText(EXAMPLE_SCHEMA_JSON);
      setCopiedSchema(true);
      setTimeout(() => setCopiedSchema(false), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  const handleSave = async () => {
    if (!validation || !validation.ok) return;
    setSaving(true);
    try {
      const res = await onSavePack(validation.pack);
      setSavedMsg(
        `Saved! ${res.added} new card(s) added, ${res.updated} card(s) updated (progress preserved).`
      );
      setRawJson('');
      setValidation(null);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 sm:items-center sm:p-4">
      <div className="flex max-h-[92dvh] w-full max-w-lg flex-col rounded-t-3xl border border-slate-700/80 bg-[#0B1F3A] shadow-2xl sm:rounded-3xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700/70 px-4 py-3.5">
          <div className="flex items-center gap-2">
            <Upload className="h-5 w-5 text-[#19C3D6]" />
            <h2 className="text-base font-bold text-white">Import JSON Pack</h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowHelp((s) => !s)}
              className="flex h-10 items-center gap-1 rounded-xl border border-slate-700 bg-[#11294B] px-2.5 text-xs font-semibold text-[#19C3D6]"
            >
              <HelpCircle className="h-4 w-4" />
              <span>Schema</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-[#11294B] text-slate-300"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-3.5 overflow-y-auto p-4">
          {showHelp && (
            <div className="rounded-2xl border border-[#19C3D6]/40 bg-[#11294B] p-3.5 text-xs text-slate-200">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#19C3D6]">
                  Required JSON Pack Schema
                </span>
                <button
                  type="button"
                  onClick={handleCopyExample}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-600 bg-[#0B1F3A] px-2 py-1 text-[11px] font-semibold text-slate-200"
                >
                  {copiedSchema ? (
                    <>
                      <Check className="h-3 w-3 text-[#10B981]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy Example
                    </>
                  )}
                </button>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-300">
                <li>
                  Root: <code className="text-cyan-200">pack_id</code>,{' '}
                  <code className="text-cyan-200">pack_title</code>,{' '}
                  <code className="text-cyan-200">cards[]</code>
                </li>
                <li>
                  Card types: <code className="text-cyan-200">mcq</code> (needs{' '}
                  <code className="text-cyan-200">options[]</code> containing{' '}
                  <code className="text-cyan-200">answer</code>),{' '}
                  <code className="text-cyan-200">fill_blank</code> (needs{' '}
                  <code className="text-cyan-200">code_snippet</code> with{' '}
                  <code className="text-cyan-200">___</code> + optional{' '}
                  <code className="text-cyan-200">chips[]</code>), or{' '}
                  <code className="text-cyan-200">flashcard</code>.
                </li>
                <li>
                  Merging by <code className="text-cyan-200">id</code> updates
                  wording without resetting your SRS progress.
                </li>
              </ul>
              <pre
                dir="ltr"
                className="mt-2.5 max-h-40 overflow-auto rounded-xl bg-[#071528] p-2.5 font-mono text-[11px] text-cyan-100"
              >
                {EXAMPLE_SCHEMA_JSON}
              </pre>
            </div>
          )}

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="pack-json-input"
                className="text-xs font-semibold text-slate-300"
              >
                Paste Gemini JSON output
              </label>
              <label className="cursor-pointer text-xs font-semibold text-[#19C3D6]">
                Load .json file
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
            <textarea
              id="pack-json-input"
              dir="ltr"
              rows={8}
              value={rawJson}
              onChange={(e) => {
                setRawJson(e.target.value);
                setValidation(null);
                setSavedMsg(null);
              }}
              placeholder='{"pack_id": "...", "pack_title": "...", "cards": [...]}'
              className="w-full rounded-2xl border border-slate-700/80 bg-[#071528] p-3 font-mono text-xs text-cyan-100 placeholder-slate-500 focus:border-[#19C3D6] focus:outline-none"
            />
          </div>

          {validation && !validation.ok && (
            <div className="rounded-2xl border border-[#EF4444]/50 bg-[#EF4444]/10 p-3.5 text-xs text-red-200">
              <div className="flex items-center gap-1.5 font-bold text-[#EF4444]">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>Schema Validation Failed</span>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-4">
                {validation.errors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          {validation && validation.ok && (
            <div className="rounded-2xl border border-[#10B981]/50 bg-[#10B981]/10 p-3.5 text-xs text-emerald-100">
              <div className="flex items-center gap-1.5 font-bold text-[#10B981]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Pack Validated</span>
              </div>
              <div className="mt-2 space-y-1">
                <div>
                  <span className="text-slate-400">Title:</span>{' '}
                  <strong className="text-white">
                    {validation.pack.pack_title}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-400">Categories:</span>{' '}
                  <span className="text-slate-200">
                    {validation.topics.join(', ')}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">Cards:</span>{' '}
                  <strong className="text-[#10B981]">
                    {validation.newCount} new
                  </strong>{' '}
                  ·{' '}
                  <strong className="text-[#19C3D6]">
                    {validation.updatedCount} updated
                  </strong>
                </div>
              </div>
            </div>
          )}

          {savedMsg && (
            <div className="rounded-2xl border border-[#10B981]/60 bg-[#10B981]/15 p-3.5 text-xs font-semibold text-[#10B981]">
              {savedMsg}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex gap-2.5 border-t border-slate-700/70 p-4 pb-safe">
          <button
            type="button"
            disabled={!rawJson.trim()}
            onClick={handleValidate}
            className="min-h-[48px] flex-1 rounded-xl border border-[#19C3D6]/60 bg-[#11294B] px-4 text-sm font-bold text-[#19C3D6] transition active:scale-[0.98] disabled:opacity-40"
          >
            Validate &amp; Preview
          </button>

          <button
            type="button"
            disabled={!validation || !validation.ok || saving}
            onClick={handleSave}
            className="flex min-h-[48px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#10B981] px-4 text-sm font-bold text-[#0B1F3A] transition active:scale-[0.98] disabled:opacity-40"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? 'Saving...' : 'Save to Offline'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
