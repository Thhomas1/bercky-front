"use client";

import { useParams, useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { useGetUser } from "@/hooks/useGetUser";
import { useGetUserReports } from "@/hooks/useGetUserReports";
import type { PublicUser } from "@/types/user";
import { Button } from "@/components/ui/button";
import { ReportCard } from "@/components/ReportCard";
import { ProfileHeader } from "@/components/profile/ProfileHeader";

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
  const zone = user.zone?.trim() || "Bernal";

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-5 pt-6 pb-32 sm:px-8 sm:pt-10">
      <button
        type="button"
        onClick={() => router.back()}
        className="text-muted-foreground hover:text-foreground flex items-center gap-1 self-start text-[15px] font-semibold"
      >
        <ChevronLeft className="size-[18px]" strokeWidth={2.2} />
        Volver
      </button>

      <ProfileHeader
        centered
        name={user.name}
        lastname={user.lastname ? `${user.lastname.charAt(0)}.` : null}
        photo={user.photo}
        subtitle={
          count > 0
            ? `De ${zone}, ${count === 1 ? "1 reporte publicado" : `${count} reportes publicados`}`
            : `De ${zone}`
        }
      />

      <p className="bg-muted text-muted-foreground rounded-[14px] px-3.5 py-3 text-sm leading-snug sm:mx-auto sm:max-w-md sm:text-center">
        Para hablar con {user.name}, entrá a uno de sus reportes. Sus datos de
        contacto no son públicos.
      </p>

      <section className="flex flex-col gap-3.5">
        <h2 className="font-display text-foreground text-[22px] font-extrabold tracking-[-0.01em] sm:text-[26px]">
          Sus reportes
        </h2>
        {isLoadingReports && (
          <p className="text-muted-foreground text-sm">Cargando reportes...</p>
        )}
        {!isLoadingReports && count === 0 && (
          <p className="text-muted-foreground text-[15px]">
            Todavía no publicó reportes.
          </p>
        )}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] sm:gap-4.5">
          {reports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </div>
      </section>
    </div>
  );
}
