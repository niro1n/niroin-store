import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "NIROIN STORE",
    template: "%s - NIROIN",
  },
  description:
    "NIROIN - Platform digital untuk topup game, pembelian aplikasi premium, dan lain-lain.",
  icons: {
    icon: [
      {
        url: "/icons/niroin-b.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icons/niroin-w.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: [
      {
        url: "/icons/niroin-b.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icons/niroin-w.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        plusJakartaSans.variable,
        inter.variable,
      )}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
