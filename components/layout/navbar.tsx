"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Menu, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "../ui/button";

const navItems = [
  { id: "home", label: "Beranda", href: "/" },
  { id: "topup", label: "TopUp Game", href: "/topup-game" },
  { id: "app", label: "Aplikasi Premium", href: "/app-premium" },
  { id: "track", label: "Lacak Pesanan", href: "/track-order" },
];

export function Navbar() {
  const [activeTab, setActiveTab] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-3 sm:top-4 z-50 w-full flex flex-col items-center px-3 sm:px-4 pointer-events-none">
      {/* Floating Glass Navbar */}
      <nav
        className={`flex items-center justify-between gap-2 sm:gap-4 w-full max-w-6xl h-14 sm:h-16 px-4 sm:px-6 rounded-full border pointer-events-auto transition-all duration-300 ${
          isScrolled
            ? "bg-white/45 dark:bg-zinc-950/45 backdrop-blur-xl border-black/10 dark:border-white/10 shadow-lg shadow-black/5"
            : "bg-white/70 dark:bg-zinc-950/70 backdrop-blur-md border-black/5 dark:border-white/10 shadow-md shadow-black/5"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/icons/niroin-b.png"
            alt="Niroin Logo"
            width={36}
            height={36}
            className="w-8 h-8 sm:w-9 sm:h-9 dark:hidden object-contain"
            priority
          />
          <Image
            src="/icons/niroin-w.png"
            alt="Niroin Logo"
            width={36}
            height={36}
            className="w-8 h-8 sm:w-9 sm:h-9 hidden dark:block object-contain"
            priority
          />
        </Link>

        {/* Desktop Navigation Tabs */}
        <div className="hidden md:flex items-center justify-center">
          <ul className="relative flex items-center p-1 bg-black/4 dark:bg-white/6 rounded-full border border-black/5 dark:border-white/5">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <li
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative z-10 px-4 py-1.5 text-sm font-semibold font-secondary cursor-pointer transition-colors duration-200 select-none ${
                    isActive
                      ? "text-zinc-950 dark:text-white"
                      : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-pill"
                      className="absolute inset-0 rounded-full bg-white dark:bg-zinc-800 shadow-sm -z-10"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                  <Link
                    href={item.href}
                    onClick={(e) => {
                      if (item.href.startsWith("#")) e.preventDefault();
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right Section Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop Login Button */}
          <div className="hidden md:flex items-center">
            <Button
              size="sm"
              className="h-9 px-5 font-bold font-primary rounded-full cursor-pointer shadow-sm"
            >
              LOGIN
            </Button>
          </div>

          {/* Mobile Search Toggle Button */}
          <button
            type="button"
            onClick={() => {
              setIsSearchOpen(!isSearchOpen);
              if (isMenuOpen) setIsMenuOpen(false);
            }}
            className="flex md:hidden items-center justify-center w-9 h-9 rounded-full text-zinc-700 dark:text-zinc-200 hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors"
            aria-label="Cari"
          >
            <Search className="w-4.5 h-4.5" />
          </button>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            onClick={() => {
              setIsMenuOpen(!isMenuOpen);
              if (isSearchOpen) setIsSearchOpen(false);
            }}
            className="flex md:hidden items-center justify-center w-9 h-9 rounded-full text-zinc-700 dark:text-zinc-200 hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors"
            aria-label="Menu Navigasi"
          >
            <motion.div
              initial={false}
              animate={{ rotate: isMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </motion.div>
          </button>
        </div>
      </nav>

      {/* Mobile Slide-down Search Bar */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="w-full max-w-6xl mt-2 px-1 pointer-events-auto md:hidden"
          >
            <div className="relative flex items-center p-2 rounded-2xl bg-white/80 dark:bg-zinc-950/85 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-xl">
              <Search className="absolute left-4.5 w-4 h-4 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                autoFocus
                placeholder="Cari game atau aplikasi..."
                className="w-full h-10 pl-10 pr-9 text-sm font-primary bg-black/4 dark:bg-white/6 border border-black/5 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="absolute right-3.5 flex items-center justify-center w-6 h-6 rounded-full text-muted-foreground hover:text-foreground"
                aria-label="Tutup Pencarian"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Popup Menu (Clean, No Duplicate Search) */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="w-full max-w-6xl mt-2 px-1 pointer-events-auto md:hidden"
          >
            <div className="flex flex-col gap-3 p-4 rounded-3xl bg-white/80 dark:bg-zinc-950/85 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-2xl">
              {/* Navigation Links */}
              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={(e) => {
                        setActiveTab(item.id);
                        setIsMenuOpen(false);
                        if (item.href.startsWith("#")) e.preventDefault();
                      }}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl font-secondary text-sm font-semibold transition-all ${
                        isActive
                          ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-sm"
                          : "text-zinc-600 hover:bg-black/4 dark:text-zinc-300 dark:hover:bg-white/[0.06]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-4 h-4 opacity-60" />
                    </Link>
                  );
                })}
              </div>

              {/* Divider */}
              <div className="h-px bg-black/[0.06] dark:bg-white/[0.08]" />

              {/* Mobile Login Button */}
              <Button
                size="lg"
                className="w-full h-11 font-bold font-primary rounded-2xl cursor-pointer shadow-md"
              >
                LOGIN
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
