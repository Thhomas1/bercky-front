"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { EsandiSilhouette } from "./EsandiSilhouette";

export function EsandiScene({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "fallback">(
    "loading",
  );

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    import("./esandi")
      .then(({ mountEsandi }) => {
        if (cancelled || !host.current) return;
        cleanup = mountEsandi(host.current, () => setState("ready"));
      })
      .catch(() => setState("fallback"));
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  if (state === "fallback") {
    return (
      <EsandiSilhouette className="absolute bottom-0 left-[60%] h-[62%] w-auto max-w-none -translate-x-1/2" />
    );
  }

  return (
    <div
      ref={host}
      aria-hidden
      className={cn(
        "transition-opacity duration-1000",
        state === "ready" ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}
