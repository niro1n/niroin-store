"use client";

import * as React from "react";
import { Search, Flame, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const POPULAR_SEARCHES = [
  "Mobile Legends",
  "Free Fire",
  "Valorant",
  "PUBG Mobile",
  "Genshin Impact",
  "Honor of Kings",
];

export function HeroSearch() {
  const [query, setQuery] = React.useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
  };

  const handleTagClick = (tag: string) => {
    setQuery(tag);
  };

  return (
    <div className="hidden md:flex w-full max-w-4xl mx-auto flex-col gap-3.5">
      <form
        onSubmit={handleSearch}
        className="relative flex items-center p-1.5 sm:p-2 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-black/10 dark:border-white/15 rounded-2xl sm:rounded-full shadow-lg shadow-black/5 transition-all duration-300 focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10"
      >
        <div className="flex items-center justify-center pl-3 sm:pl-4 text-muted-foreground">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari game favorit atau produk digital (misal: Mobile Legends, Valorant, Free Fire)..."
          className="w-full bg-transparent px-3 py-2.5 text-sm sm:text-base placeholder:text-muted-foreground focus:outline-none font-primary"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="p-1 mr-2 text-muted-foreground hover:text-foreground rounded-full transition-colors cursor-pointer"
            aria-label="Hapus pencarian"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <Button
          type="submit"
          size="icon"
          aria-label="Cari"
          className="rounded-xl sm:rounded-full w-10 h-10 sm:w-11 sm:h-11 font-primary shrink-0 cursor-pointer shadow-sm"
        >
          <Search className="w-4 h-4 sm:w-5 sm:h-5" />
        </Button>
      </form>

      {/* Populer Search Chips */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-xs text-muted-foreground px-2">
        <span className="font-semibold text-foreground/80 flex items-center gap-1 shrink-0">
          <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          Pencarian Populer:
        </span>
        {POPULAR_SEARCHES.map((game) => (
          <button
            key={game}
            type="button"
            onClick={() => handleTagClick(game)}
            className="px-2.5 py-1 rounded-full bg-black/4 dark:bg-white/6 hover:bg-black/8 dark:hover:bg-white/10 text-zinc-700 dark:text-zinc-300 hover:text-foreground border border-black/5 dark:border-white/10 transition-all cursor-pointer select-none"
          >
            {game}
          </button>
        ))}
      </div>
    </div>
  );
}
