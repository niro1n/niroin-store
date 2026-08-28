"use client";

import * as React from "react";
import { HeadphonesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SupportCtaButton() {
  const handleClick = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-support-chat"));
    }
  };

  return (
    <Button
      type="button"
      size="lg"
      onClick={handleClick}
      className="rounded-xl px-6 font-semibold cursor-pointer shrink-0"
    >
      <HeadphonesIcon className="w-4 h-4 mr-2" />
      Chat dengan Support
    </Button>
  );
}
