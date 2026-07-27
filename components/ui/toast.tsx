"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, XCircle, Info, X } from "lucide-react";
import type { Toast as ToastData, ToastVariant } from "@/hooks/use-toast";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const VARIANT_STYLES: Record<
  ToastVariant,
  { accent: string; Icon: typeof CheckCircle2 }
> = {
  default: { accent: "text-foreground", Icon: Info },
  success: { accent: "text-green-400", Icon: CheckCircle2 },
  error: { accent: "text-red-400", Icon: XCircle },
  info: { accent: "text-foreground", Icon: Info },
};

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastData;
  onDismiss: (id: string) => void;
}) {
  const reduce = useReducedMotion();
  const { accent, Icon } = VARIANT_STYLES[toast.variant ?? "default"];

  return (
    <motion.div
      layout
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, transition: { duration: 0.15 } }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      style={{ willChange: "transform, opacity" }}
      className="pointer-events-auto w-[min(92vw,360px)] rounded-xl border border-border/60 bg-card shadow-2xl backdrop-blur"
      role="status"
    >
      <div className="flex items-start gap-3 p-4">
        <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${accent}`} aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">{toast.title}</p>
          {toast.description && (
            <p className="mt-0.5 text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {toast.description}
            </p>
          )}
        </div>
        <button
          onClick={() => onDismiss(toast.id)}
          aria-label="Dismiss notification"
          className="shrink-0 rounded p-1 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}

export function Toaster({
  toasts,
  onDismiss,
}: {
  toasts: ToastData[];
  onDismiss: (id: string) => void;
}) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-[100] flex flex-col items-center gap-2 px-4">
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}
