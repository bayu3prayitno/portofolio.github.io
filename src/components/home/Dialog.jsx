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
      className="dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="p-6 sm:p-7">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 id="dialog-title" className="min-w-0 break-words text-2xl font-bold leading-tight tracking-tight">{title}</h2>
          <button type="button" onClick={() => ref.current.close()} aria-label={closeLabel} className="icon-button">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
