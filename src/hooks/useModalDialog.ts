import { useEffect, useRef } from "react";

/**
 * Opens a native <dialog> as a modal while the calling component is mounted:
 * locks page scroll, closes on unmount, and reports user-initiated closes
 * (Escape, backdrop, close button) through onClose. The parent restores focus.
 */
export function useModalDialog(onClose: () => void) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    document.documentElement.classList.add("dialog-open");
    if (!dialog.open) dialog.showModal();

    const handleClose = () => {
      if (!dialog.open) onClose();
    };
    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
      document.documentElement.classList.remove("dialog-open");
      if (dialog.open) dialog.close();
    };
  }, [onClose]);

  return dialogRef;
}
