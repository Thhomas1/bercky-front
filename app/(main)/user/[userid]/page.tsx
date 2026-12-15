"use client";

import { useParams, useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { useGetUser } from "@/hooks/useGetUser";
import { useGetUserReports } from "@/hooks/useGetUserReports";
import type { PublicUser } from "@/types/user";
import { Button } from "@/components/ui/button";
import { ReportCard } from "@/components/ReportCard";
import { ProfileBand } from "@/components/profile/ProfileBand";
import { statusOf } from "@/components/profile/MyReports";
import { Status } from "@/types/enums";

export default function UserProfilePage() {
  const params = useParams();
  const router = useRouter();
  const userId = Number(params.userid);

  const { data, isLoading, isError } = useGetUser(userId);
  const { data: reports = [], isLoading: isLoadingReports } =
    useGetUserReports(userId);

  if (isLoading) {
    return (
      <p className="text-muted-foreground p-10 text-center">
        Cargando perfil...
      </p>
    );
  }

  const user = data as PublicUser | undefined;

  if (isError || !user || isNaN(userId)) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 p-10">
        <p className="text-destructive">
          No se pudo cargar el perfil del usuario.
        </p>
        <Button variant="outline" onClick={() => router.back()}>
          Volver atrás
        </Button>
      </div>
    );
  }

  const count = reports.length;
  const returned = reports.filter(
    (r) => statusOf(r) === Status.Encontrado,
  ).length;

  return (
    <div className="pb-32 lg:pb-16">
      <ProfileBand
        name={user.name}
        lastname={user.lastname ? `${user.lastname.charAt(0)}.` : null}
        photo={user.photo}
        zone={user.zone}
        onBack={() => router.back()}
        stats={[
          {
            value: count,
            label: count === 1 ? "aviso publicado" : "avisos publicados",
          },
          {
            value: returned,
            label: returned === 1 ? "volvió a casa" : "volvieron a casa",
            highlight: true,
          },
        ]}
      />

      <div className="mx-auto flex max-w-5xl flex-col gap-5 px-5 pt-6 sm:px-8 sm:pt-9">
        <p className="text-muted-foreground flex items-start gap-2 rounded-[16px] bg-[#EEF2FB] px-4 py-3 text-sm leading-snug">
          <Lock className="text-brand mt-0.5 size-4 shrink-0" strokeWidth={2} />
          Para hablar con {user.name}, entrá a uno de sus reportes. Sus datos de
          contacto no son públicos.
        </p>

        <section className="flex flex-col gap-4">
          <h2 className="font-display text-foreground text-[26px] font-black tracking-[-0.02em] sm:text-[28px]">
            Sus avisos
          </h2>
          {isLoadingReports && (
            <p className="text-muted-foreground text-sm">Cargando avisos...</p>
          )}
          {!isLoadingReports && count === 0 && (
            <p className="text-muted-foreground text-[15px]">
              Todavía no publicó avisos.
            </p>
          )}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] sm:gap-4.5">
            {reports.map((report) => (
              <ReportCard key={report.id} report={report} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
