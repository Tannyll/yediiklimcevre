"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";

interface DeleteConfirmButtonProps {
  readonly itemLabel: string;
  readonly onConfirm: () => Promise<void>;
}

export function DeleteConfirmButton({ itemLabel, onConfirm }: DeleteConfirmButtonProps) {
  const [confirming, setConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (confirming) {
    return (
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          disabled={isPending}
          onClick={() => {
            startTransition(async () => {
              await onConfirm();
              setConfirming(false);
            });
          }}
          className="px-2.5 py-1.5 text-xs font-semibold bg-red-700 text-white hover:bg-red-800 rounded-xs transition-colors cursor-pointer disabled:opacity-50"
        >
          {isPending ? "Siliniyor..." : "Evet, Sil"}
        </button>
        <button
          type="button"
          disabled={isPending}
          onClick={() => setConfirming(false)}
          className="px-2.5 py-1.5 text-xs font-medium border border-hairline bg-paper text-ink-700 hover:border-forest-900 rounded-xs transition-colors cursor-pointer"
        >
          Vazgeç
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setConfirming(true)}
      aria-label={`${itemLabel} kaydını sil`}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 border border-red-200 bg-paper hover:bg-red-50 transition-colors rounded-xs cursor-pointer"
    >
      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Sil</span>
    </button>
  );
}
