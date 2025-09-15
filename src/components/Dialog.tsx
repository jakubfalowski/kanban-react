import { PropsWithChildren, useEffect } from "react";
export function Dialog({
  title,
  children,
  onClose,
}: PropsWithChildren<{ title: string; onClose: () => void }>) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center"
      role="dialog"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 p-4 rounded w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex justify-between mb-2">
          <strong>{title}</strong>
          <button onClick={onClose}>✕</button>
        </header>
        {children}
      </div>
    </div>
  );
}
