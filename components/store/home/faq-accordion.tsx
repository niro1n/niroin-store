"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types/faq";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = React.useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full flex flex-col gap-3">
      {items.map((item) => {
        const isOpen = openId === item.id;

        return (
          <div
            key={item.id}
            className={cn(
              "rounded-2xl transition-all duration-200 overflow-hidden",
              "bg-white/80 dark:bg-zinc-900/70 backdrop-blur-xl",
              "border shadow-xs",
              isOpen
                ? "border-black/20 dark:border-white/25 shadow-sm"
                : "border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20",
            )}
          >
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              className="w-full py-4 px-5 sm:px-6 flex items-center justify-between text-left gap-4 cursor-pointer select-none"
            >
              <span className="font-semibold text-sm sm:text-base text-zinc-950 dark:text-zinc-50 tracking-tight">
                {item.question}
              </span>
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200",
                  "bg-black/5 dark:bg-white/10 text-zinc-700 dark:text-zinc-300",
                  isOpen && "rotate-180 bg-black/10 dark:bg-white/15 text-zinc-950 dark:text-zinc-50",
                )}
              >
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>

            <motion.div
              initial={false}
              animate={{
                height: isOpen ? "auto" : 0,
                opacity: isOpen ? 1 : 0,
              }}
              transition={{
                duration: 0.25,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="overflow-hidden"
            >
              <div className="px-5 sm:px-6 pb-4 pt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-primary font-medium leading-relaxed border-t border-black/5 dark:border-white/5">
                {item.answer}
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
