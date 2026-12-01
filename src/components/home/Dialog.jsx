/* eslint-disable react/prop-types */
import { useEffect, useRef } from "react";
import { X } from "lucide-react";

// Native modal dialog: focus trapping and Escape come from the browser.
export default function Dialog({ title, closeLabel, onClose, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="dialog rounded-lg border border-white/10 font-sans"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <header className="flex items-start justify-between gap-3 border-b border-white/10 p-5">
        <h2 id="dialog-title" className="heading-text min-w-0 break-words text-left text-sm leading-snug">{title}</h2>
        <button
          type="button"
          onClick={() => ref.current.close()}
          aria-label={closeLabel}
          className="-mr-2 -my-1.5 grid h-9 w-9 shrink-0 place-items-center rounded-md text-neutral-400 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400"
        >
          <X size={17} aria-hidden="true" />
        </button>
      </header>
      <div className="p-5 text-sm leading-relaxed">
        {children}
      </div>
    </dialog>
  );
}
