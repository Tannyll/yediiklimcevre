"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly title: string;
  readonly subtitle?: string;
  readonly children: ReactNode;
}

export function Modal({ open, onClose, title, subtitle, children }: ModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-forest-950/70 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-xl bg-paper border border-hairline shadow-2xl rounded-xs overflow-hidden">
        <div className="flex items-start justify-between gap-4 border-b border-hairline bg-sage-50 px-6 py-5">
          <div className="space-y-1">
            {subtitle ? (
              <p className="tabular-meta text-[11px] uppercase tracking-[0.16em] text-gold-600">
                {subtitle}
              </p>
            ) : null}
            <h3 id="modal-title" className="font-editorial text-2xl text-forest-900">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Pencereyi kapat"
            className="flex h-8 w-8 shrink-0 items-center justify-center border border-hairline bg-paper text-ink-700 hover:border-forest-900 hover:text-forest-900 transition-colors cursor-pointer rounded-xs"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="px-6 py-6">{children}</div>
      </div>
    </div>
  );
}
