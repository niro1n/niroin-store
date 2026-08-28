"use client";

import * as React from "react";
import { motion } from "motion/react";
import {
  Zap,
  ShieldCheck,
  CreditCard,
  Headphones,
  Clock,
  Shield,
  Wallet,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { FeatureItem } from "@/types/features";

const ICON_MAP = {
  zap: Zap,
  "shield-check": ShieldCheck,
  "credit-card": CreditCard,
  headphones: Headphones,
};

const BACK_BADGE_ICON_MAP = {
  clock: Clock,
  shield: Shield,
  wallet: Wallet,
  headphones: Headphones,
};

interface FeatureCardProps {
  feature: FeatureItem;
}

export function FeatureCard({ feature }: FeatureCardProps) {
  const [isFlipped, setIsFlipped] = React.useState(false);
  const Icon = ICON_MAP[feature.iconName] || Zap;
  const BackBadgeIcon = BACK_BADGE_ICON_MAP[feature.backBadgeIconName] || Clock;

  return (
    <div
      className="h-60 sm:h-66.25 w-full cursor-pointer select-none"
      style={{ perspective: 1000 }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped((prev) => !prev)}
    >
      <motion.div
        className="relative w-full h-full rounded-3xl"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{
          duration: 0.6,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className={cn(
            "absolute inset-0 h-full w-full rounded-3xl p-5 sm:p-6 flex flex-col justify-between",
            "bg-white/80 dark:bg-zinc-900/70 backdrop-blur-xl",
            "border border-black/10 dark:border-white/10 shadow-xs",
            "hover:border-black/20 dark:hover:border-white/25 hover:shadow-md transition-all duration-300",
            "overflow-hidden",
          )}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full blur-2xl pointer-events-none bg-black/5 dark:bg-white/5" />

          <div className="flex items-center justify-between">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center bg-black/5 dark:bg-white/10 text-zinc-950 dark:text-zinc-100 border border-black/5 dark:border-white/10 shadow-xs transition-transform duration-300">
              <Icon className="w-5 h-5" />
            </div>

            <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          </div>

          <div className="flex flex-col gap-1.5 z-10">
            <h3 className="font-bold text-base sm:text-xl tracking-tight text-zinc-950 dark:text-zinc-50">
              {feature.title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-primary font-medium leading-snug">
              {feature.shortText}
            </p>
          </div>

          <div className="w-full pt-2 flex items-center justify-between border-t border-black/5 dark:border-white/5">
            <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5 font-primary">
              <CheckCircle2 className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-100" />
              Layanan Unggulan
            </span>
            <span className="text-xs text-zinc-400 dark:text-zinc-500 font-primary">
              Niroin
            </span>
          </div>
        </div>

        <div
          className={cn(
            "absolute inset-0 h-full w-full rounded-3xl p-5 sm:p-6 flex flex-col justify-between",
            "bg-zinc-950 text-white dark:bg-zinc-900 border border-zinc-800 dark:border-zinc-700 shadow-xl overflow-hidden",
          )}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-2xl pointer-events-none bg-white/5" />

          <div className="flex items-center justify-between z-10">
            <div className="px-2.5 py-1 sm:px-3 rounded-full border border-white/15 bg-white/10 text-zinc-200 text-xs font-semibold flex items-center gap-1.5 shadow-xs">
              <BackBadgeIcon className="w-3.5 h-3.5 text-zinc-300" />
              {feature.backBadge}
            </div>

            <div className="w-8 h-8 rounded-xl flex items-center justify-center border border-white/10 bg-white/5 text-zinc-300">
              <Icon className="w-4 h-4" />
            </div>
          </div>

          <div className="flex flex-col gap-1 z-10">
            <h4 className="font-bold text-sm sm:text-base text-white tracking-tight">
              {feature.title}
            </h4>
            <p className="text-[11px] sm:text-xs text-zinc-300 dark:text-zinc-300 leading-relaxed font-primary line-clamp-3 sm:line-clamp-none">
              {feature.backDescription}
            </p>
          </div>

          <div className="z-10 pt-2 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-200 font-primary">
              {feature.backHighlight}
            </span>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 dark:bg-emerald-300" />
              <span className="text-xs text-zinc-400 uppercase tracking-wider font-mono">
                Aktif
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
