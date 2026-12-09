"use client";

import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ShareButtonProps {
  text: string;
  url: string;
  label?: string;
  className?: string;
}

export const ShareButton = ({
  text,
  url,
  label = "Compartir",
  className,
}: ShareButtonProps) => {
  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ text, url });
        return;
      } catch {
        return;
      }
    }
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className={cn(
        "bg-brand-soft text-brand hover:bg-brand-soft/70 flex h-12 items-center justify-center gap-2 rounded-[14px] text-[15px] font-semibold transition-colors active:scale-[0.98] sm:h-14 sm:text-[17px]",
        className,
      )}
    >
      <MessageCircle className="size-[18px]" strokeWidth={2} />
      {label}
    </button>
  );
};

export default ShareButton;
