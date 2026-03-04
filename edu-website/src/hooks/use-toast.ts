import { useState } from "react";

interface Toast {
  id: number;
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  function addToast(toast: Omit<Toast, "id">) {
    const id = Date.now();
    setToasts((prev) => [...prev, { ...toast, id }]);
  }

  function removeToast(id: number) {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }

  return { toasts, addToast, removeToast };
}

// For convenience
export const toast = (message: string) => alert(message);
