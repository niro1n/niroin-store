export type FeatureIconName =
  | "zap"
  | "shield-check"
  | "credit-card"
  | "headphones";

export type FeatureBackBadgeIconName =
  | "clock"
  | "shield"
  | "wallet"
  | "headphones";

export interface FeatureItem {
  id: string;
  title: string;
  shortText: string;
  iconName: FeatureIconName;
  backBadge: string;
  backBadgeIconName: FeatureBackBadgeIconName;
  backDescription: string;
  backHighlight: string;
}
