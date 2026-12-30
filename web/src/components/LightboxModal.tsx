import { useEffect } from "react";
import { X } from "lucide-react";

interface LightboxModalProps {
  imageUrl: string | null;
  title: string;
  caption: string;
  onClose: () => void;
}

export function LightboxModal({ imageUrl, title, caption, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!imageUrl) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [imageUrl, onClose]);

  if (!imageUrl) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="pl-card max-h-[92vh] w-full max-w-3xl overflow-y-auto p-4 sm:p-5"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-base font-semibold sm:text-lg">{title}</h3>
            <p className="text-xs sm:text-sm" style={{ color: "var(--text-secondary)" }}>
              {caption}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ xem ảnh"
            className="pl-btn-outline shrink-0 px-2.5 py-2"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div
          className="overflow-hidden rounded-lg border"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <img src={imageUrl} alt={title} className="max-h-[75vh] w-full object-contain bg-slate-100 dark:bg-slate-900" />
        </div>
      </div>
    </div>
  );
}
