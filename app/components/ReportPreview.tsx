"use client";

import type { Comment } from "@/types/comment";
import type { ReportDetail } from "@/types/report";
import { Status } from "@/types/enums";
import { useGetReport } from "@/hooks/useGetReport";
import { useGetCommentsByReport } from "@/hooks/useGetCommentsByReport";
import { useGetProfile } from "@/hooks/useGetProfile";
import { ErrorReport } from "./errors/errorReport";
import { ReportHero } from "./report/ReportHero";
import { ReportHeader } from "./report/ReportHeader";
import { LastSeenCard } from "./report/LastSeenCard";
import { ReportActions } from "./report/ReportActions";
import { SightingsTimeline } from "./report/SightingsTimeline";
import { CommentList } from "./report/CommentList";
import {
  animalLabel,
  describeAnimal,
  headline,
  isSighting,
  reportStatus,
  reportUrl,
} from "@/lib/report";

const storyTitle: Record<Status, string> = {
  [Status.Perdido]: "Lo que cuenta su familia",
  [Status.Encontrado]: "Lo que cuenta quien lo encontró",
  [Status.Transito]: "Lo que cuenta quien lo cuida",
};

const byDateDesc = (a: Comment, b: Comment) =>
  new Date(b.seen_at ?? b.createdat).getTime() -
  new Date(a.seen_at ?? a.createdat).getTime();

const byDateAsc = (a: Comment, b: Comment) =>
  new Date(a.createdat).getTime() - new Date(b.createdat).getTime();

export const ReportPreview = ({ id: reportId }: { id: number }) => {
  const { data, isLoading, isError } = useGetReport(reportId);
  const { data: commentsData, isLoading: isLoadingComments } =
    useGetCommentsByReport(reportId);
  const { data: currentUser } = useGetProfile();

  if (isLoading)
    return (
      <p className="text-muted-foreground p-10 text-center">Cargando...</p>
    );

  const report = data as ReportDetail | undefined;
  if (isError || !report) return <ErrorReport />;

  const status = reportStatus(report);
  const label = animalLabel(report.animal);
  const comments: Comment[] = commentsData ?? [];
  const sightings = comments.filter(isSighting).sort(byDateDesc);
  const plainComments = comments.filter((c) => !isSighting(c)).sort(byDateAsc);
  const origin = [report.spotted, report.zonereport]
    .filter((part) => part?.trim())
    .join(", ");
  const author = report.user?.name;
  const description = describeAnimal(report.animal);
  const shareText = `${headline(status, report.animal)}${description ? ` (${description})` : ""} en ${report.zonereport || "Bernal"}.`;

  return (
    <div className="mx-auto pb-28 sm:max-w-2xl sm:px-8 sm:pt-8 lg:grid lg:max-w-7xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-12 lg:pt-10 lg:pb-16">
      <div className="lg:col-start-1 lg:row-start-1">
        <ReportHero photo={report.photo} alt={`Foto de ${label}`} />
      </div>

      <aside className="flex flex-col gap-4 px-5 pt-[18px] sm:gap-5 sm:px-0 sm:pt-6 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:gap-6 lg:self-start lg:pt-0">
        <ReportHeader
          status={status}
          animal={report.animal}
          author={author}
          authorId={report.user?.id}
          createdat={report.createdat}
        />
        <LastSeenCard
          status={status}
          spotted={report.spotted}
          zone={report.zonereport}
          createdat={report.createdat}
          location={report.location}
          lastSighting={sightings.find((s) => s.place)}
          label={label}
        />
        <ReportActions
          reportId={report.id}
          status={status}
          isOwner={!!currentUser && currentUser.id === report.user?.id}
          isLoggedIn={!!currentUser}
          animalLabel={label}
          finderName={author || "quien lo publicó"}
          shareText={shareText}
          shareUrl={reportUrl(report.id)}
        />
      </aside>

      <div className="flex flex-col gap-7 px-5 pt-7 sm:gap-9 sm:px-0 sm:pt-10 lg:col-start-1 lg:row-start-2 lg:gap-11 lg:pt-11">
        {report.description?.trim() && (
          <section className="flex flex-col gap-2">
            <h2 className="font-display text-foreground text-[22px] font-extrabold tracking-[-0.01em] sm:text-[26px] lg:text-[30px]">
              {storyTitle[status]}
            </h2>
            <p className="text-muted-foreground max-w-2xl text-base leading-relaxed sm:text-[17px] lg:text-lg">
              {report.description}
            </p>
          </section>
        )}

        {(status === Status.Perdido || sightings.length > 0) && (
          <SightingsTimeline
            sightings={sightings}
            status={status}
            origin={origin}
            createdat={report.createdat}
            author={author}
          />
        )}

        <CommentList
          comments={plainComments}
          reportId={report.id}
          currentUserId={currentUser?.id}
          isLoading={isLoadingComments}
        />
      </div>
    </div>
  );
};

export default ReportPreview;
