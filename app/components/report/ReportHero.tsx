"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronLeft, PawPrint } from "lucide-react";

interface ReportHeroProps {
  photo: string | null;
  alt: string;
}

export const ReportHero = ({ photo, alt }: ReportHeroProps) => {
  const router = useRouter();

  return (
    <div className="bg-photo text-brand/40 relative aspect-square w-full overflow-hidden sm:aspect-4/3 sm:rounded-3xl">
      {photo ? (
        <Image
          src={photo}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 640px, 100vw"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2">
          <PawPrint className="size-12" strokeWidth={1.5} />
          <span className="text-muted-foreground text-sm">Sin foto</span>
        </div>
      )}
      <button
        type="button"
        onClick={() => router.back()}
        aria-label="Volver"
        className="text-foreground absolute top-3.5 left-3.5 flex size-11 items-center justify-center rounded-full bg-white shadow-sm transition-transform active:scale-95 sm:hidden"
      >
        <ChevronLeft className="size-5" strokeWidth={2.2} />
      </button>
    </div>
  );
};

export default ReportHero;
