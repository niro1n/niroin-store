import { Button, buttonVariants } from "@/components/ui/button";
import {
  HeadphonesIcon,
  HelpCircle,
  MessageSquareQuote,
  ShieldCheckIcon,
  Sparkles,
  ZapIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { HeroCarousel } from "@/components/store/home/hero-carousel";
import { HeroSearch } from "@/components/store/home/hero-search";
import { FeatureCard } from "@/components/store/home/feature-card";
import { HowToBuyTabs } from "@/components/store/home/how-to-buy-tabs";
import { CustomerReviews } from "@/components/store/home/customer-reviews";
import { FaqAccordion } from "@/components/store/home/faq-accordion";
import { SupportCtaButton } from "@/components/store/home/support-cta-button";
import { FEATURES } from "@/constants/features";
import { CUSTOMER_REVIEWS } from "@/constants/reviews";
import { FAQ_ITEMS } from "@/constants/faq";

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="container mx-auto md:max-w-6xl px-4 py-8 lg:py-10 font-secondary flex flex-col justify-center min-h-[calc(100svh-5.5rem)] lg:min-h-[calc(100vh-6rem)]">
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
              <a
                href="#cara-transaksi"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "rounded-xl px-6 font-semibold cursor-pointer",
                })}
              >
                Cara Transaksi
              </a>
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

      {/* Keunggulan Section */}
      <section className="container mx-auto md:max-w-6xl px-4 py-12 lg:py-16 font-secondary">
        <div className="flex flex-col items-center text-center gap-3 mb-10 lg:mb-12">
          <Badge
            variant="secondary"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/10 text-zinc-900 dark:text-zinc-100"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Keunggulan NIROIN
          </Badge>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-linear-to-b from-foreground via-foreground/90 to-muted-foreground">
            Kenapa Memilih Kami?
          </h2>

          <p className="text-muted-foreground text-sm sm:text-base max-w-xl font-primary">
            Pengalaman transaksi produk digital terbaik dengan jaminan
            kecepatan, keamanan, dan kemudahan dalam satu genggaman.
          </p>
        </div>

        <div className="-mx-4 px-4 flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scrollbar-none [&::-webkit-scrollbar]:hidden py-2 sm:py-0">
          {FEATURES.map((feature) => (
            <div
              key={feature.id}
              className="w-[78vw] max-w-72.5 sm:w-auto sm:max-w-none shrink-0 snap-center"
            >
              <FeatureCard feature={feature} />
            </div>
          ))}
          
          <div className="w-1 shrink-0 sm:hidden" aria-hidden="true" />
        </div>
      </section>

      {/* Cara Transaksi Section */}
      <section
        id="cara-transaksi"
        className="container mx-auto md:max-w-6xl px-4 py-12 lg:py-16 font-secondary scroll-mt-20"
      >
        <div className="flex flex-col items-center text-center gap-3 mb-8 lg:mb-10">
          <Badge
            variant="secondary"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/10 text-zinc-900 dark:text-zinc-100"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Panduan Transaksi
          </Badge>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-linear-to-b from-foreground via-foreground/90 to-muted-foreground">
            Cara Mudah Bertransaksi
          </h2>

          <p className="text-muted-foreground text-sm sm:text-base max-w-xl font-primary">
            Ikuti 4 langkah praktis berikut untuk melakukan pembelian produk
            digital dan top up game di NIROIN dengan proses instan.
          </p>
        </div>

        <HowToBuyTabs />
      </section>

      {/* Customer Reviews Section */}
      <section
        id="ulasan"
        className="container mx-auto md:max-w-6xl px-4 py-12 lg:py-16 font-secondary"
      >
        <div className="flex flex-col items-center text-center gap-3 mb-8 lg:mb-10">
          <Badge
            variant="secondary"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/10 text-zinc-900 dark:text-zinc-100"
          >
            <MessageSquareQuote className="w-3.5 h-3.5" />
            Ulasan Pelanggan
          </Badge>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-linear-to-b from-foreground via-foreground/90 to-muted-foreground">
            Apa Kata Mereka?
          </h2>

          <p className="text-muted-foreground text-sm sm:text-base max-w-xl font-primary">
            Pengalaman customer setelah bertransaksi di NIROIN.
          </p>
        </div>

        <CustomerReviews reviews={CUSTOMER_REVIEWS} />
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="container mx-auto md:max-w-4xl px-4 py-12 lg:py-16 font-secondary"
      >
        <div className="flex flex-col items-center text-center gap-3 mb-8 lg:mb-10">
          <Badge
            variant="secondary"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/10 text-zinc-900 dark:text-zinc-100"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Pertanyaan Umum
          </Badge>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-linear-to-b from-foreground via-foreground/90 to-muted-foreground">
            Pertanyaan yang Sering Diajukan
          </h2>

          <p className="text-muted-foreground text-sm sm:text-base max-w-xl font-primary">
            Temukan jawaban cepat atas pertanyaan yang sering diajukan mengenai
            layanan dan transaksi produk digital di NIROIN.
          </p>
        </div>

        <FaqAccordion items={FAQ_ITEMS} />

        {/* Support Area */}
        <div className="mt-8 sm:mt-10 p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-zinc-900/70 backdrop-blur-xl border border-black/10 dark:border-white/10 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <div className="flex flex-col gap-1">
            <h3 className="text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50 tracking-tight">
              Masih membutuhkan bantuan?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-primary font-medium">
              Tim support kami siap membantu.
            </p>
          </div>

          <SupportCtaButton />
        </div>
      </section>
    </div>
  );
}
