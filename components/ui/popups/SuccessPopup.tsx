import { useEffect } from "react";

interface SuccessPopupProps {
  open: boolean;
  title?: string;
  message: string;
  durationMs?: number;
  onClose?: () => void;
  className?: string;
  showCloseButton?: boolean;
}

export default function SuccessPopup({
  open,
  title = "Success",
  message,
  durationMs = 3000,
  onClose,
  className = "",
  showCloseButton = false,
}: SuccessPopupProps) {
  useEffect(() => {
    if (!open) return;

    const timeoutId = setTimeout(() => {
      onClose?.();
    }, durationMs);

    return () => clearTimeout(timeoutId);
  }, [durationMs, onClose, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-[2px]">
      <div
        className={`w-full max-w-md rounded-2xl border border-emerald-500/30 bg-neutral-900 p-6 shadow-2xl shadow-emerald-900/20 ${className}`}
        role="alertdialog"
        aria-live="polite"
        aria-modal="true"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              {title}
            </p>
            <h3 className="mt-2 text-xl font-semibold text-white">{message}</h3>
          </div>

          {showCloseButton && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="text-sm text-gray-400 transition-colors hover:text-white"
              aria-label="Close popup"
            >
              ✕
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
