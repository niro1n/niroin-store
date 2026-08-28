"use client";

import * as React from "react";
import {
  MessageCircle,
  X,
  ArrowLeft,
  Send,
  Clock,
  Headphones,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  sender: "support" | "user";
  text: string;
  time: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "init-1",
    sender: "support",
    text: "Halo! 👋 Selamat datang di layanan bantuan NIROIN. Ada yang bisa kami bantu seputar pesanan atau produk digital Anda?",
    time: "Baru saja",
  },
];

export function FloatingSupport() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [view, setView] = React.useState<"select" | "web-chat">("select");
  const [messages, setMessages] =
    React.useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = React.useState("");
  const widgetRef = React.useRef<HTMLDivElement>(null);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  // Listen for global open event (e.g. from FAQ section or Footer buttons)
  React.useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setView("select");
    };

    window.addEventListener("open-support-chat", handleOpen);
    return () => window.removeEventListener("open-support-chat", handleOpen);
  }, []);

  // Close on Escape or click outside
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        widgetRef.current &&
        !widgetRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Auto scroll messages to bottom
  React.useEffect(() => {
    if (view === "web-chat") {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, view]);

  const handleOpenWhatsapp = () => {
    const message = encodeURIComponent(
      "Halo NIROIN, saya membutuhkan bantuan seputar transaksi produk digital.",
    );
    window.open(`https://wa.me/?text=${message}`, "_blank");
    setIsOpen(false);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: inputText.trim(),
      time: "Baru saja",
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");

    // Simulated friendly auto-reply
    setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: `support-${Date.now()}`,
        sender: "support",
        text: "Terima kasih telah menghubungi kami. Pesan Anda telah kami terima dan tim customer support kami akan segera membalas.",
        time: "Baru saja",
      };
      setMessages((prev) => [...prev, replyMsg]);
    }, 900);
  };

  return (
    <div ref={widgetRef} className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 font-secondary">
      {/* Floating Popup Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="fixed bottom-22 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[380px] max-w-[380px] rounded-3xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-black/10 dark:border-white/10 shadow-2xl overflow-hidden flex flex-col z-50"
            role="dialog"
            aria-label="Pusat Bantuan NIROIN"
          >
            {/* View 1: Channel Selector */}
            {view === "select" && (
              <div className="flex flex-col">
                {/* Header */}
                <div className="p-5 pb-4 border-b border-black/5 dark:border-white/5 bg-linear-to-b from-black/[0.03] dark:from-white/[0.04] to-transparent">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-black/5 dark:bg-white/10 text-zinc-950 dark:text-zinc-100 border border-black/5 dark:border-white/10">
                        <Headphones className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-zinc-950 dark:text-zinc-50 tracking-tight leading-tight">
                          Pusat Bantuan NIROIN
                        </h3>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                            Online Siap Melayani
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                      aria-label="Tutup menu chat"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-muted-foreground font-primary leading-relaxed">
                    Pilih kanal chat yang paling nyaman untuk Anda memulai bantuan:
                  </p>
                </div>

                {/* Options List */}
                <div className="p-4 flex flex-col gap-3">
                  {/* Option 1: WhatsApp (Recommended) */}
                  <button
                    type="button"
                    onClick={handleOpenWhatsapp}
                    className="w-full p-4 rounded-2xl border-2 border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/10 dark:bg-emerald-500/10 dark:hover:bg-emerald-500/15 transition-all text-left flex items-start gap-3.5 group cursor-pointer relative overflow-hidden"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                      <FaWhatsapp className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="font-bold text-xs sm:text-sm text-zinc-950 dark:text-zinc-50 tracking-tight">
                          Chat via WhatsApp
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500 text-white shadow-xs">
                          Direkomendasikan
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 font-primary leading-snug">
                        Respon cepat & praktis langsung ke WhatsApp Customer Support.
                      </p>
                    </div>
                  </button>

                  {/* Option 2: Web Chat */}
                  <button
                    type="button"
                    onClick={() => setView("web-chat")}
                    className="w-full p-4 rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] hover:bg-black/5 dark:hover:bg-white/6 transition-all text-left flex items-start gap-3.5 group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                      <MessageCircle className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="font-bold text-xs sm:text-sm text-zinc-950 dark:text-zinc-50 tracking-tight">
                          Live Chat di Website
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-black/5 dark:bg-white/10 text-muted-foreground">
                          Browser
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 font-primary leading-snug">
                        Mulai obrolan langsung di dalam halaman website ini.
                      </p>
                    </div>
                  </button>
                </div>

                {/* Footer Note */}
                <div className="px-5 py-3 border-t border-black/5 dark:border-white/5 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground font-primary bg-black/[0.01] dark:bg-white/[0.01]">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <span>Rata-rata waktu respon: &lt; 2 menit</span>
                </div>
              </div>
            )}

            {/* View 2: Live Web Chat Screen */}
            {view === "web-chat" && (
              <div className="flex flex-col h-[420px]">
                {/* Chat Header */}
                <div className="p-3.5 px-4 border-b border-black/5 dark:border-white/5 flex items-center justify-between gap-2 bg-black/[0.02] dark:bg-white/[0.02] shrink-0">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setView("select")}
                      className="p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                      aria-label="Kembali ke pilihan kanal"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-zinc-950 dark:text-zinc-50">
                        Live Support NIROIN
                      </h4>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Online
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                    aria-label="Tutup chat"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Messages List Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 font-primary text-xs [scrollbar-width:thin]">
                  {messages.map((msg) => {
                    const isSupport = msg.sender === "support";
                    return (
                      <div
                        key={msg.id}
                        className={cn(
                          "flex flex-col max-w-[85%]",
                          isSupport ? "self-start items-start" : "self-end items-end ml-auto",
                        )}
                      >
                        <div
                          className={cn(
                            "p-3 rounded-2xl leading-relaxed shadow-2xs",
                            isSupport
                              ? "bg-black/5 dark:bg-white/10 text-zinc-900 dark:text-zinc-100 rounded-tl-sm border border-black/5 dark:border-white/5"
                              : "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 rounded-tr-sm",
                          )}
                        >
                          {msg.text}
                        </div>
                        <span className="text-[9px] text-muted-foreground mt-1 px-1 font-mono">
                          {msg.time}
                        </span>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input Form */}
                <form
                  onSubmit={handleSendMessage}
                  className="p-3 border-t border-black/5 dark:border-white/5 flex items-center gap-2 bg-white dark:bg-zinc-900 shrink-0"
                >
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Tulis pesan bantuan Anda..."
                    className="flex-1 bg-black/5 dark:bg-white/10 px-3.5 py-2 rounded-xl text-xs sm:text-sm placeholder:text-muted-foreground focus:outline-none font-primary"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    aria-label="Kirim pesan"
                    className="w-9 h-9 rounded-xl shrink-0 cursor-pointer shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </Button>
                </form>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="Buka Chat Support"
        className={cn(
          "h-14 w-14 sm:h-15 sm:w-15 rounded-full shadow-2xl flex items-center justify-center cursor-pointer transition-all duration-300 relative group",
          isOpen
            ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 rotate-90 scale-95"
            : "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 hover:scale-105 active:scale-95",
        )}
      >
        {/* Pulsing Online Indicator (visible when closed) */}
        {!isOpen && (
          <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white dark:border-zinc-950"></span>
          </span>
        )}

        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6 sm:w-6.5 sm:h-6.5 transition-transform group-hover:scale-110" />
        )}
      </button>
    </div>
  );
}
