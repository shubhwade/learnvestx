"use client";

import { Toaster as ToasterView } from "@/components/ui/toast";
import { dismiss, useToast } from "@/hooks/use-toast";

/**
 * Mount once in the dashboard layout to render active toasts. Toasts are
 * triggered via the `useToast()` hook from anywhere in the tree.
 */
export function Toaster() {
  const { toasts } = useToast();
  if (toasts.length === 0) return null;
  return <ToasterView toasts={toasts} onDismiss={dismiss} />;
}
