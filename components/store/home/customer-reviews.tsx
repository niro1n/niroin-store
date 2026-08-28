import * as React from "react";
import { Star, ShieldCheck, ShoppingBag } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CustomerReview } from "@/types/review";

interface CustomerReviewsProps {
  reviews?: CustomerReview[];
}

function StarRating({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn(
            "w-3.5 h-3.5 sm:w-4 sm:h-4",
            index < rating
              ? "fill-amber-400 text-amber-400"
              : "fill-zinc-200 text-zinc-300 dark:fill-zinc-800 dark:text-zinc-700",
          )}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: CustomerReview }) {
  return (
    <div className="h-full w-full rounded-3xl p-5 sm:p-6 flex flex-col justify-between bg-white/80 dark:bg-zinc-900/70 backdrop-blur-xl border border-black/10 dark:border-white/10 shadow-xs hover:border-black/20 dark:hover:border-white/25 hover:shadow-md transition-all duration-300 relative overflow-hidden group select-none">
      <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full blur-2xl pointer-events-none bg-black/5 dark:bg-white/5" />

      {/* Top Header: Star Rating & Verified Badge */}
      <div className="flex items-center justify-between gap-2 z-10">
        <StarRating rating={review.rating} />

        {review.isVerified && (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-400/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
            <ShieldCheck className="w-3 h-3" />
            Terverifikasi
          </span>
        )}
      </div>

      {/* Review Comment */}
      <div className="my-4 z-10">
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 font-primary font-medium leading-relaxed line-clamp-3">
          &ldquo;{review.comment}&rdquo;
        </p>
      </div>

      {/* Customer Information */}
      <div className="w-full pt-3 flex items-center justify-between border-t border-black/5 dark:border-white/5 z-10">
        <div>
          <h4 className="font-bold text-xs sm:text-sm text-zinc-950 dark:text-zinc-50 tracking-tight">
            {review.name}
          </h4>
          {review.productName && (
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-primary">
              {review.productName}
            </p>
          )}
        </div>

        {review.date && (
          <span className="text-[11px] text-zinc-400 dark:text-zinc-500 font-mono">
            {review.date}
          </span>
        )}
      </div>
    </div>
  );
}

export function CustomerReviews({ reviews = [] }: CustomerReviewsProps) {
  if (reviews.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto rounded-3xl p-7 sm:p-10 bg-white/80 dark:bg-zinc-900/70 backdrop-blur-xl border border-black/10 dark:border-white/10 shadow-xs text-center flex flex-col items-center relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-36 h-36 rounded-full blur-3xl pointer-events-none bg-black/5 dark:bg-white/5" />
        <div className="absolute -bottom-16 -left-16 w-36 h-36 rounded-full blur-3xl pointer-events-none bg-black/5 dark:bg-white/5" />

        {/* Rating Stars Graphic */}
        <div className="flex items-center gap-1.5 mb-4 px-3.5 py-1.5 rounded-full bg-black/4 dark:bg-white/6 border border-black/5 dark:border-white/10">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 fill-amber-400/80 text-amber-500"
            />
          ))}
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight mb-2">
          Jadilah salah satu customer pertama yang memberikan ulasan.
        </h3>

        <p className="text-xs sm:text-sm text-muted-foreground font-primary max-w-md leading-relaxed mb-6">
          Nikmati pengalaman transaksi produk digital yang cepat, aman, dan
          mudah di NIROIN. Mulai pesanan Anda sekarang dan bagikan pengalaman
          Anda bersama kami.
        </p>

        <a
          href="#"
          className={buttonVariants({
            size: "lg",
            className: "rounded-xl px-6 font-semibold cursor-pointer flex items-center gap-2",
          })}
        >
          <ShoppingBag className="w-4 h-4" />
          Mulai Belanja
        </a>
      </div>
    );
  }

  return (
    <div className="-mx-4 px-4 flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scrollbar-none [&::-webkit-scrollbar]:hidden py-2 sm:py-0">
      {reviews.map((review) => (
        <div
          key={review.id}
          className="w-[78vw] max-w-72.5 sm:w-auto sm:max-w-none shrink-0 snap-center"
        >
          <ReviewCard review={review} />
        </div>
      ))}

      <div className="w-1 shrink-0 sm:hidden" aria-hidden="true" />
    </div>
  );
}
