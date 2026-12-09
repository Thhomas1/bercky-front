import Link from "next/link";
import type { Status } from "@/types/enums";
import type { Animal } from "@/types/animal";
import { statusNames, statusStyles } from "@/types/animal";
import { describeAnimal, headline, timeAgo } from "@/lib/report";

interface ReportHeaderProps {
  status: Status;
  animal?: Animal;
  author?: string;
  authorId?: number;
  createdat: string;
}

export const ReportHeader = ({
  status,
  animal,
  author,
  authorId,
  createdat,
}: ReportHeaderProps) => {
  const description = describeAnimal(animal);
  const published = `Publicado ${timeAgo(createdat)}`;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2.5">
        <span
          className={`rounded-full px-3 py-1 text-[13px] font-bold sm:px-3.5 sm:py-1.5 sm:text-[15px] ${statusStyles[status]}`}
        >
          {statusNames[status]}
        </span>
        <span className="text-muted-foreground text-sm sm:text-base">
          {published}
          {author && (
            <>
              {" por "}
              {authorId ? (
                <Link
                  href={`/user/${authorId}`}
                  className="text-brand font-semibold hover:underline"
                >
                  {author}
                </Link>
              ) : (
                author
              )}
            </>
          )}
        </span>
      </div>
      <h1 className="font-display text-foreground mt-1 text-[34px] leading-[1.05] font-extrabold tracking-[-0.025em] text-balance sm:text-[44px] lg:text-[56px] lg:leading-[1.02]">
        {headline(status, animal)}
      </h1>
      {description && (
        <p className="text-muted-foreground text-[17px] leading-snug sm:text-[19px] lg:text-xl">
          {description}
        </p>
      )}
    </div>
  );
};

export default ReportHeader;
