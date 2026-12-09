import type { Status } from "@/types/enums";
import type { Animal } from "@/types/animal";
import { statusNames, statusStyles } from "@/types/animal";
import { describeAnimal, headline, timeAgo } from "@/lib/report";

interface ReportHeaderProps {
  status: Status;
  animal?: Animal;
  author?: string;
  createdat: string;
}

export const ReportHeader = ({
  status,
  animal,
  author,
  createdat,
}: ReportHeaderProps) => {
  const description = describeAnimal(animal);
  const published = [
    "Publicado",
    timeAgo(createdat),
    author ? `por ${author}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2.5">
        <span
          className={`rounded-full px-3 py-1 text-[13px] font-bold sm:text-sm ${statusStyles[status]}`}
        >
          {statusNames[status]}
        </span>
        <span className="text-muted-foreground text-sm sm:text-[15px]">
          {published}
        </span>
      </div>
      <h1 className="font-display text-foreground mt-1 text-[34px] leading-[1.05] font-extrabold tracking-[-0.025em] text-balance lg:text-5xl lg:leading-[1.02]">
        {headline(status, animal)}
      </h1>
      {description && (
        <p className="text-muted-foreground text-[17px] leading-snug lg:text-[19px]">
          {description}
        </p>
      )}
    </div>
  );
};

export default ReportHeader;
