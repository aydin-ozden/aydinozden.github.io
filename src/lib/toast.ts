import { useSyncExternalStore } from "react";

export type ToastIcon = "check" | "trophy" | "sparkles" | "info";

export interface Toast {
  id: number;
  message: string;
  icon?: ToastIcon;
}

let toasts: Toast[] = [];
let counter = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function toast(message: string, opts: { icon?: ToastIcon; duration?: number } = {}) {
  const id = ++counter;
  toasts = [...toasts.slice(-2), { id, message, icon: opts.icon }];
  emit();
  window.setTimeout(() => dismissToast(id), opts.duration ?? 2600);
}

export function dismissToast(id: number) {
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}

export function useToasts() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => toasts,
    () => toasts,
  );
}
