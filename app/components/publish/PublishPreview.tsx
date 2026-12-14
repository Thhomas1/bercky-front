import Image from "next/image";
import { PawPrint } from "lucide-react";
import { statusNames, statusStyles } from "@/types/animal";
import { capitalize, isKnown } from "@/lib/report";
import { buildDescription, whenLabel, type PublishValues } from "./publish";

export const previewTitle = (v: PublishValues) =>
  isKnown(v.animal_name)
    ? v.animal_name.trim()
    : `${capitalize(v.animal_type)} sin nombre`;

export const PublishPreview = ({
  values,
  photo,
  compact,
}: {
  values: PublishValues;
  photo: string | null;
  compact?: boolean;
}) => {
  const where = [values.spotted.trim(), whenLabel(values.when)]
    .filter(Boolean)
    .join(" · ");

  return (
    <article
      className={`bg-card overflow-hidden rounded-[20px] border ${compact ? "flex gap-3.5 p-3" : "flex flex-col"}`}
    >
      <div
        className={`bg-photo text-brand/40 relative shrink-0 overflow-hidden ${
          compact ? "size-[108px] rounded-[14px]" : "aspect-square w-full"
        }`}
      >
        {photo ? (
          <Image src={photo} alt="" fill unoptimized className="object-cover" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-1">
            <PawPrint className="size-8" strokeWidth={1.6} />
            <span className="text-muted-foreground text-xs">Sin foto</span>
          </div>
        )}
      </div>
      <div
        className={`flex min-w-0 flex-col gap-1 ${compact ? "pt-0.5" : "px-4 pt-3.5 pb-4"}`}
      >
        <span
          className={`self-start rounded-full px-2.5 py-0.5 text-xs font-bold ${statusStyles[values.status]}`}
        >
          {statusNames[values.status]}
        </span>
        <span className="font-display text-foreground truncate text-[22px] leading-tight font-extrabold">
          {previewTitle(values)}
        </span>
        <span className="text-muted-foreground line-clamp-2 text-sm">
          {buildDescription(values)}
        </span>
        {where && (
          <span className="text-muted-foreground text-[13px]">{where}</span>
        )}
      </div>
    </article>
  );
};

export default PublishPreview;
