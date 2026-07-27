"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

export type ToastVariant = "default" | "success" | "error" | "info";

export type Toast = {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
  /** Auto-dismiss after ms (0 = sticky). Defaults to 5000. */
  duration?: number;
};

type Listener = () => void;

let toasts: Toast[] = [];
const listeners = new Set<Listener>();

function emit() {
  toasts = [...toasts];
  listeners.forEach((l) => l());
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return toasts;
}

function genId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function dismiss(id: string) {
  toasts = toasts.filter((t) => t.id !== id);
  listeners.forEach((l) => l());
}

type ToastInput = Omit<Toast, "id"> & { id?: string };

function push(input: ToastInput) {
  const id = input.id ?? genId();
  const toast: Toast = { duration: 5000, variant: "default", ...input, id };
  toasts = [...toasts, toast];
  listeners.forEach((l) => l());

  if (toast.duration && toast.duration > 0) {
    setTimeout(() => dismiss(id), toast.duration);
  }
  return id;
}

/**
 * Hook to control and read toasts. Toasts are stored in a module-level store so
 * they can be triggered from anywhere (event handlers, async callbacks) without
 * threading context through props.
 */
export function useToast() {
  const store = useSyncExternalStore(subscribe, getSnapshot, () => [] as Toast[]);
  // Ensure SSR/hydration safety: render nothing on the server.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return {
    toasts: mounted ? store : [],
    toast: push,
    dismiss,
    success: (title: string, description?: string, opts?: Partial<Toast>) =>
      push({ title, description, variant: "success", ...opts }),
    error: (title: string, description?: string, opts?: Partial<Toast>) =>
      push({ title, description, variant: "error", duration: 7000, ...opts }),
    info: (title: string, description?: string, opts?: Partial<Toast>) =>
      push({ title, description, variant: "info", ...opts }),
  };
}

export { dismiss };
