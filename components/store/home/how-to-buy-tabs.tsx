"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Gamepad2,
  AppWindow,
  UserCheck,
  CreditCard,
  Zap,
  Mail,
  Wallet,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { HOW_TO_BUY_TABS } from "@/constants/how-to-buy";
import type {
  HowToBuyCategory,
  HowToBuyIconName,
  HowToBuyStep,
} from "@/types/how-to-buy";

const STEP_ICON_MAP: Record<
  HowToBuyIconName,
  React.ComponentType<{ className?: string }>
> = {
  gamepad: Gamepad2,
  "user-check": UserCheck,
  "credit-card": CreditCard,
  zap: Zap,
  "app-window": AppWindow,
  mail: Mail,
  wallet: Wallet,
  "shield-check": ShieldCheck,
  "check-circle": CheckCircle2,
};

const TAB_ICON_MAP = {
  gamepad: Gamepad2,
  "app-window": AppWindow,
};

interface StepCardProps {
  step: HowToBuyStep;
  isLast: boolean;
}

function StepCard({ step, isLast }: StepCardProps) {
  const Icon = STEP_ICON_MAP[step.iconName] || Sparkles;

  return (
    <div className="h-60 sm:h-66.25 w-full select-none">
      <div
        className={cn(
          "h-full w-full rounded-3xl p-5 sm:p-6 flex flex-col justify-between",
          "bg-white/80 dark:bg-zinc-900/70 backdrop-blur-xl",
          "border border-black/10 dark:border-white/10 shadow-xs",
          "hover:border-black/20 dark:hover:border-white/25 hover:shadow-md transition-all duration-300",
          "relative overflow-hidden group",
        )}
      >
        <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full blur-2xl pointer-events-none bg-black/5 dark:bg-white/5" />

        <div className="flex items-center justify-between z-10">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center bg-black/5 dark:bg-white/10 text-zinc-950 dark:text-zinc-100 border border-black/5 dark:border-white/10 shadow-xs group-hover:scale-105 transition-transform duration-300">
            <Icon className="w-5 h-5" />
          </div>

          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-black/5 dark:bg-white/10 text-zinc-900 dark:text-zinc-100 border border-black/5 dark:border-white/10">
            0{step.stepNumber}
          </span>
        </div>

        <div className="flex flex-col gap-1.5 z-10">
          <h3 className="font-bold text-base sm:text-xl tracking-tight text-zinc-950 dark:text-zinc-50">
            {step.title}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-primary font-medium leading-snug">
            {step.description}
          </p>
        </div>

        <div className="w-full pt-2 flex items-center justify-between border-t border-black/5 dark:border-white/5 z-10">
          <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5 font-primary">
            {isLast ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-100" />
                <span>Siap Digunakan</span>
              </>
            ) : (
              <span>{step.badgeText || `Langkah 0${step.stepNumber}`}</span>
            )}
          </span>

          <span className="text-xs text-zinc-400 dark:text-zinc-500 font-primary">
            Niroin
          </span>
        </div>
      </div>
    </div>
  );
}

export function HowToBuyTabs() {
  const [activeTabId, setActiveTabId] =
    React.useState<HowToBuyCategory>("game");

  const currentTab =
    HOW_TO_BUY_TABS.find((tab) => tab.id === activeTabId) || HOW_TO_BUY_TABS[0];

  return (
    <div className="w-full flex flex-col items-center">
      {/* Sliding Tab Switcher */}
      <div className="mb-8 lg:mb-10 p-1.5 rounded-full bg-black/5 dark:bg-white/10 border border-black/5 dark:border-white/10 flex items-center gap-1">
        {HOW_TO_BUY_TABS.map((tab) => {
          const TabIcon = TAB_ICON_MAP[tab.iconName] || Sparkles;
          const isActive = tab.id === activeTabId;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTabId(tab.id)}
              className={cn(
                "relative px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer select-none flex items-center gap-2",
                isActive
                  ? "text-zinc-950 dark:text-zinc-50"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100",
              )}
              aria-selected={isActive}
              role="tab"
            >
              {isActive && (
                <motion.div
                  layoutId="activeHowToBuyTab"
                  className="absolute inset-0 rounded-full bg-white dark:bg-zinc-800 shadow-xs border border-black/5 dark:border-white/10"
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 32,
                  }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <TabIcon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span className="hidden md:inline-block text-[10px] px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10 font-normal">
                  {tab.badge}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Step Cards Grid / Horizontal Snap */}
      <div className="w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="-mx-4 px-4 flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scrollbar-none [&::-webkit-scrollbar]:hidden py-2 sm:py-0"
          >
            {currentTab.steps.map((step, index) => (
              <div
                key={step.stepNumber}
                className="w-[78vw] max-w-72.5 sm:w-auto sm:max-w-none shrink-0 snap-center"
              >
                <StepCard
                  step={step}
                  isLast={index === currentTab.steps.length - 1}
                />
              </div>
            ))}

            <div className="w-1 shrink-0 sm:hidden" aria-hidden="true" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
