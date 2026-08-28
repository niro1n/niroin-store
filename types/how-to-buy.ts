export type HowToBuyIconName =
  | "gamepad"
  | "user-check"
  | "credit-card"
  | "check-circle"
  | "app-window"
  | "mail"
  | "wallet"
  | "shield-check"
  | "zap";

export interface HowToBuyStep {
  stepNumber: number;
  title: string;
  description: string;
  iconName: HowToBuyIconName;
  badgeText?: string;
}

export type HowToBuyCategory = "game" | "app";

export interface HowToBuyTab {
  id: HowToBuyCategory;
  label: string;
  shortLabel: string;
  iconName: "gamepad" | "app-window";
  badge: string;
  steps: HowToBuyStep[];
}
