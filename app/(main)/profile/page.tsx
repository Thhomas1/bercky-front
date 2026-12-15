"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useGetProfile } from "@/hooks/useGetProfile";
import { useGetMyReports } from "@/hooks/useGetMyReports";
import type { Profile } from "@/types/user";
import { ProfileBand } from "@/components/profile/ProfileBand";
import { ProfileDetails } from "@/components/profile/ProfileDetails";
import { PhoneNudge } from "@/components/profile/PhoneNudge";
import { MyReports, statusOf } from "@/components/profile/MyReports";
import { Status } from "@/types/enums";
import { EditProfileSheet } from "@/components/profile/EditProfileSheet";

export default function ProfilePage() {
  const router = useRouter();
  const { data, isLoading, isError } = useGetProfile();
  const { data: reports = [], isLoading: isLoadingReports } = useGetMyReports();
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (isError) router.push("/auth/login");
  }, [isError, router]);

  if (isLoading) {
    return <p className="text-muted-foreground p-10">Cargando perfil...</p>;
  }

  const user = data as Profile | undefined;
  if (isError || !user) return null;

  const sightings = reports.reduce(
    (total, r) => total + (r.comments_count ?? 0),
    0,
  );
  const returned = reports.filter(
    (r) => statusOf(r) === Status.Encontrado,
  ).length;

  return (
    <div className="pb-32 lg:pb-16">
      <ProfileBand
        name={user.name}
        lastname={user.lastname}
        photo={user.photo}
        zone={user.zone}
        stats={[
          {
            value: reports.length - returned,
            label:
              reports.length - returned === 1
                ? "aviso activo"
                : "avisos activos",
          },
          ...(reports.some((r) => r.comments_count !== undefined)
            ? [
                {
                  value: sightings,
                  label: sightings === 1 ? "avistamiento" : "avistamientos",
                },
              ]
            : []),
          { value: returned, label: "volvió a casa", highlight: true },
        ]}
        onEdit={() => setIsEditing(true)}
      />

      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 pt-6 sm:px-8 sm:pt-9 lg:flex-row lg:items-start lg:gap-8">
        <div className="flex min-w-0 flex-col gap-4 lg:order-2 lg:w-[320px] lg:shrink-0">
          {!user.phonenumber?.trim() && (
            <PhoneNudge onAdd={() => setIsEditing(true)} />
          )}
          <div className="hidden lg:block">
            <ProfileDetails
              mail={user.mail}
              phone={user.phonenumber}
              zone={user.zone}
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-6 lg:order-1">
          <MyReports reports={reports} isLoading={isLoadingReports} />
          <div className="lg:hidden">
            <ProfileDetails
              mail={user.mail}
              phone={user.phonenumber}
              zone={user.zone}
            />
          </div>
        </div>
      </div>

      <EditProfileSheet
        open={isEditing}
        onOpenChange={setIsEditing}
        user={user}
      />
    </div>
  );
}
