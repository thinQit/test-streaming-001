'use client';
interface LightboxProps {
  open: boolean;
  src: string | null;
  onClose: () => void;
}

export function Lightbox({ open, src, onClose }: LightboxProps) {
  if (!open || !src) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-4xl overflow-hidden rounded-lg bg-white">
        <button
          type="button"
          className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-foreground shadow"
          onClick={onClose}
          aria-label="Close image preview"
        >
          Close
        </button>
        <img src={src} alt="Product preview" className="h-full w-full object-cover" />
      </div>
    </div>
  );
}

export default Lightbox;
