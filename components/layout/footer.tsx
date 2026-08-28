"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaTiktok } from "react-icons/fa6";
import { LegalModal } from "@/components/layout/legal-modal";

export function Footer() {
  const [activeModal, setActiveModal] = React.useState<
    "terms" | "privacy" | null
  >(null);

  return (
    <>
      <footer className="w-full border-t border-black/10 dark:border-white/10 bg-background/50 backdrop-blur-xs font-secondary">
        <div className="container mx-auto md:max-w-6xl px-4 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
            {/* Brand & Description */}
            <div className="md:col-span-5 flex flex-col gap-3.5">
              <Link href="/" className="flex items-center gap-2.5 w-fit">
                <Image
                  src="/icons/niroin-b.png"
                  alt="Niroin Logo"
                  width={32}
                  height={32}
                  className="w-7 h-7 sm:w-8 sm:h-8 dark:hidden object-contain"
                />
                <Image
                  src="/icons/niroin-w.png"
                  alt="Niroin Logo"
                  width={32}
                  height={32}
                  className="w-7 h-7 sm:w-8 sm:h-8 hidden dark:block object-contain"
                />
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-zinc-950 dark:text-zinc-50 font-secondary">
                  NIROIN
                </span>
              </Link>

              <p className="text-muted-foreground text-xs sm:text-sm font-primary leading-relaxed max-w-sm">
                Platform digital untuk berbagai kebutuhan digitalmu.
              </p>
            </div>

            {/* Navigation Groups */}
            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              {/* Produk */}
              <div className="flex flex-col gap-3">
                <h4 className="font-bold text-xs sm:text-sm text-zinc-950 dark:text-zinc-50 tracking-tight">
                  Produk
                </h4>
                <ul className="flex flex-col gap-2 font-primary text-xs sm:text-sm text-muted-foreground">
                  <li>
                    <Link
                      href="/topup-game"
                      className="hover:text-foreground transition-colors"
                    >
                      Top Up Game
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/app-premium"
                      className="hover:text-foreground transition-colors"
                    >
                      Aplikasi Premium
                    </Link>
                  </li>
                  <li>
                    <span className="text-muted-foreground/60 cursor-default">
                      Voucher
                    </span>
                  </li>
                </ul>
              </div>

              {/* Bantuan */}
              <div className="flex flex-col gap-3">
                <h4 className="font-bold text-xs sm:text-sm text-zinc-950 dark:text-zinc-50 tracking-tight">
                  Bantuan
                </h4>
                <ul className="flex flex-col gap-2 font-primary text-xs sm:text-sm text-muted-foreground">
                  <li>
                    <Link
                      href="/#faq"
                      className="hover:text-foreground transition-colors"
                    >
                      FAQ
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#cara-transaksi"
                      className="hover:text-foreground transition-colors"
                    >
                      Cara Pembelian
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        if (typeof window !== "undefined") {
                          window.dispatchEvent(new CustomEvent("open-support-chat"));
                        }
                      }}
                      className="hover:text-foreground transition-colors text-left cursor-pointer"
                    >
                      Chat Support
                    </button>
                  </li>
                </ul>
              </div>

              {/* Media Sosial */}
              <div className="flex flex-col gap-3">
                <h4 className="font-bold text-xs sm:text-sm text-zinc-950 dark:text-zinc-50 tracking-tight">
                  Media Sosial
                </h4>
                <ul className="flex flex-col gap-2.5 font-primary text-xs sm:text-sm text-muted-foreground">
                  <li>
                    <a
                      href="#"
                      className="flex items-center gap-2 hover:text-foreground transition-colors group w-fit"
                    >
                      <FaInstagram className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                      <span>Instagram</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="flex items-center gap-2 hover:text-foreground transition-colors group w-fit"
                    >
                      <FaTiktok className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
                      <span>TikTok</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Copyright & Legal */}
          <div className="mt-12 pt-6 sm:pt-8 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-primary text-center sm:text-left">
            <p>© 2026 NIROIN. Hak cipta dilindungi.</p>

            <div className="flex items-center gap-5 sm:gap-6">
              <button
                type="button"
                onClick={() => setActiveModal("terms")}
                className="hover:text-foreground transition-colors cursor-pointer"
              >
                Syarat & Ketentuan
              </button>
              <button
                type="button"
                onClick={() => setActiveModal("privacy")}
                className="hover:text-foreground transition-colors cursor-pointer"
              >
                Kebijakan Privasi
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Scrollable Modal */}
      <LegalModal
        type={activeModal}
        onClose={() => setActiveModal(null)}
      />
    </>
  );
}
