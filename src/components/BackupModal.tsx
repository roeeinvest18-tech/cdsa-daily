import React, { useState } from 'react';
import {
  X,
  Download,
  Copy,
  Check,
  Upload,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import type { BackupPayload } from '../types';
import { validateBackupJson } from '../engine/schema';
import { getLocalDateString } from '../utils/bidi';

interface BackupModalProps {
  onExportBackup: () => Promise<BackupPayload>;
  onRestoreBackup: (backup: BackupPayload) => Promise<void>;
  onClose: () => void;
}

export const BackupModal: React.FC<BackupModalProps> = ({
  onExportBackup,
  onRestoreBackup,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const [restoreText, setRestoreText] = useState('');
  const [statusMsg, setStatusMsg] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  const handleDownload = async () => {
    const payload = await onExportBackup();
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cdsa-daily-backup-${getLocalDateString()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatusMsg({
      type: 'ok',
      text: `Exported ${payload.cards.length} cards and ${payload.progress.length} progress records.`,
    });
  };

  const handleCopy = async () => {
    const payload = await onExportBackup();
    const json = JSON.stringify(payload, null, 2);
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatusMsg({
        type: 'err',
        text: 'Clipboard access denied by browser. Use Download instead.',
      });
    }
  };

  const handleRestore = async () => {
    const check = validateBackupJson(restoreText);
    if (!check.ok) {
      setStatusMsg({ type: 'err', text: check.error });
      return;
    }
    await onRestoreBackup(check.backup);
    setRestoreText('');
    setStatusMsg({
      type: 'ok',
      text: `Restored ${check.backup.cards.length} cards and ${check.backup.progress.length} progress records!`,
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setRestoreText(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 sm:items-center sm:p-4">
      <div className="flex max-h-[90dvh] w-full max-w-lg flex-col rounded-t-3xl border border-slate-700/80 bg-[#0B1F3A] shadow-2xl sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-slate-700/70 px-4 py-3.5">
          <div className="flex items-center gap-2">
            <Download className="h-5 w-5 text-[#10B981]" />
            <h2 className="text-base font-bold text-white">
              Backup &amp; Restore Progress
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-[#11294B] text-slate-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4 pb-safe">
          <div className="rounded-2xl border border-slate-700/60 bg-[#11294B] p-4">
            <h3 className="text-sm font-bold text-white">
              Export Full Backup (JSON)
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Saves all question packs, SRS intervals, daily streaks, and stats.
              Keep a copy in iCloud Drive or Notes before clearing Safari data.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleDownload}
                className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-[#10B981] px-3 text-xs font-bold text-[#0B1F3A] transition active:scale-[0.98]"
              >
                <Download className="h-4 w-4" />
                <span>Download .JSON</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-slate-600 bg-[#0B1F3A] px-3 text-xs font-bold text-slate-200 transition active:scale-[0.98]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#10B981]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#19C3D6]" />
                    <span>Copy JSON</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-700/60 bg-[#11294B] p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">
                Restore from Backup
              </h3>
              <label className="cursor-pointer text-xs font-semibold text-[#19C3D6]">
                Load .json
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
            <textarea
              dir="ltr"
              rows={5}
              value={restoreText}
              onChange={(e) => setRestoreText(e.target.value)}
              placeholder='Paste backup JSON ("version": 1, ...)'
              className="mt-2.5 w-full rounded-xl border border-slate-700/80 bg-[#071528] p-2.5 font-mono text-xs text-cyan-100 placeholder-slate-500 focus:border-[#19C3D6] focus:outline-none"
            />
            <button
              type="button"
              disabled={!restoreText.trim()}
              onClick={handleRestore}
              className="mt-2.5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#19C3D6]/50 bg-[#0B1F3A] px-4 text-xs font-bold text-[#19C3D6] transition active:scale-[0.98] disabled:opacity-40"
            >
              <Upload className="h-4 w-4" />
              <span>Restore Backup</span>
            </button>
          </div>

          {statusMsg && (
            <div
              className={`flex items-center gap-2 rounded-xl border p-3 text-xs font-semibold ${
                statusMsg.type === 'ok'
                  ? 'border-[#10B981]/50 bg-[#10B981]/15 text-[#10B981]'
                  : 'border-[#EF4444]/50 bg-[#EF4444]/15 text-[#EF4444]'
              }`}
            >
              {statusMsg.type === 'ok' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
