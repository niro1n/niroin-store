import { Button } from "@/components/ui/button";
import { HeadphonesIcon, ShieldCheckIcon, ZapIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { HeroCarousel } from "@/components/store/home/hero-carousel";
import { HeroSearch } from "@/components/store/home/hero-search";

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col justify-center">
      {/* Hero Section */}
      <section className="container mx-auto md:max-w-6xl px-4 py-8 lg:py-10 font-secondary flex-1 flex flex-col justify-center min-h-[calc(100svh-5.5rem)] lg:min-h-[calc(100vh-6rem)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <Badge
              variant="secondary"
              className="flex items-center gap-2 w-fit px-3 py-4 rounded-full"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Top Up Digital Masa Kini{" "}
              <span className="bg-gray-400 w-1.5 h-1.5 rounded-full"></span>
              <p className="text-gray-400 dark:text-white"> Cepat & Instan</p>
            </Badge>
            <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight bg-clip-text text-transparent bg-linear-to-br from-foreground via-foreground/90 to-muted-foreground">
              Dunia Digital Anda, Lebih Mudah.
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              Temukan top up game, voucher, dan berbagai produk digital
              terlengkap dalam satu tempat dengan proses instan.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button
                size="lg"
                className="rounded-xl px-6 font-semibold cursor-pointer"
              >
                Lihat Produk
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-xl px-6 font-semibold cursor-pointer"
              >
                Cara Transaksi
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Badge
                variant="outline"
                className="py-3 px-3 text-xs gap-1.5 rounded-lg"
              >
                <ShieldCheckIcon className="w-4 h-4 text-primary" />
                100% Aman & Legal
              </Badge>
              <Badge
                variant="outline"
                className="py-3 px-3 text-xs gap-1.5 rounded-lg"
              >
                <ZapIcon className="w-4 h-4 text-amber-500" />
                Proses Otomatis
              </Badge>
              <Badge
                variant="outline"
                className="py-3 px-3 text-xs gap-1.5 rounded-lg"
              >
                <HeadphonesIcon className="w-4 h-4 text-primary" />
                CS 24/7
              </Badge>
            </div>
          </div>
          <div className="lg:col-span-6 w-full">
            <HeroCarousel />
          </div>
        </div>

        {/* Search Bar Section */}
        <div className="mt-8 lg:mt-12 w-full hidden md:block">
          <HeroSearch />
        </div>
      </section>
    </div>
  );
}
