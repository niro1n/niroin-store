"use client";

import * as React from "react";
import Image, { type StaticImageData } from "next/image";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import bannerGame from "@/public/images/hero/banner-01.png";
import bannerApp from "@/public/images/hero/banner-02.png";

interface GameBanner {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  image: string | StaticImageData;
}

const GAME_BANNERS: GameBanner[] = [
  {
    id: "game_banner",
    title: "Mau Top Up Apa?",
    subtitle: "Mau topup game? Jangan kemana-mana, cek disini aja!",
    tag: "TopUp Game",
    image: bannerGame,
  },
  {
    id: "app_banner",
    title: "Mau beli App Premium?",
    subtitle: "Beli app premium disini aja, gampang dan cepat!",
    tag: "App Premium",
    image: bannerApp,
  },
];

export function HeroCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  const plugins = React.useMemo(
    () => [
      Autoplay({
        delay: 3500,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
    [],
  );

  React.useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
      setCount(api.scrollSnapList().length);
    };

    api.on("select", onSelect);
    api.on("reInit", onSelect);

    queueMicrotask(() => {
      onSelect();
    });

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center">
      <div className="w-full relative group">
        <Carousel
          plugins={plugins}
          opts={{
            loop: true,
            align: "start",
          }}
          setApi={setApi}
          className="w-full select-none"
        >
          <CarouselContent>
            {GAME_BANNERS.map((banner) => (
              <CarouselItem key={banner.id}>
                <div className="relative aspect-16/10 w-full overflow-hidden rounded-3xl border border-border/60 bg-muted shadow-xl transition-all duration-300">
                  <Image
                    src={banner.image}
                    alt={banner.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    priority
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/35 to-transparent flex flex-col justify-end p-5 sm:p-6 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-primary/90 hover:bg-primary text-primary-foreground text-xs font-semibold backdrop-blur-md px-2.5 py-3 shadow-sm border-white">
                        <Sparkles className="w-3 h-3 mr-1 inline-block" />
                        {banner.tag}
                      </Badge>
                    </div>
                    <h3 className="font-bold text-lg sm:text-2xl text-white drop-shadow-sm tracking-tight leading-snug">
                      {banner.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-200/90 line-clamp-2 mt-1 drop-shadow-sm font-normal">
                      {banner.subtitle}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      {count > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => api?.scrollTo(index)}
              aria-label={`Slide ${index + 1}`}
              className={cn(
                "h-2 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                current === index
                  ? "w-7 bg-foreground"
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
