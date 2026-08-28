"use client";

import * as React from "react";
import { X, FileText, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { LEGAL_DOCUMENTS } from "@/constants/legal";

interface LegalModalProps {
  type: "terms" | "privacy" | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (type) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [type, onClose]);

  if (!type) return null;

  const doc = LEGAL_DOCUMENTS[type];
  const Icon = type === "terms" ? FileText : ShieldCheck;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          aria-hidden="true"
        />

        {/* Modal Dialog Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ type: "spring", stiffness: 350, damping: 28 }}
          className="relative w-full max-w-2xl max-h-[85vh] rounded-3xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 shadow-2xl flex flex-col overflow-hidden font-secondary z-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-black/5 dark:border-white/5 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-black/5 dark:bg-white/10 text-zinc-950 dark:text-zinc-100 border border-black/5 dark:border-white/10 shadow-xs">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3
                  id="legal-modal-title"
                  className="font-bold text-base sm:text-lg text-zinc-950 dark:text-zinc-50 tracking-tight"
                >
                  {doc.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-muted-foreground font-primary">
                  Pembaruan: {doc.lastUpdated}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Tutup modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className="p-5 sm:p-6 overflow-y-auto space-y-4 font-primary text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed [scrollbar-width:thin]">
            <p className="text-muted-foreground leading-relaxed">
              {doc.description}
            </p>

            <div className="flex flex-col gap-3 pt-2">
              {doc.sections.map((section, index) => (
                <div
                  key={index}
                  className="p-4 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/5 dark:border-white/5 flex flex-col gap-1.5"
                >
                  <h4 className="font-bold text-xs sm:text-sm text-zinc-950 dark:text-zinc-100 font-secondary">
                    {section.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {section.content}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 sm:p-5 border-t border-black/5 dark:border-white/5 flex items-center justify-end bg-black/[0.01] dark:bg-white/[0.01] shrink-0">
            <Button
              type="button"
              onClick={onClose}
              className="rounded-xl px-5 font-semibold font-primary cursor-pointer text-xs sm:text-sm"
            >
              Saya Mengerti
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
