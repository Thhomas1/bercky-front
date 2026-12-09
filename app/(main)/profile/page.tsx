"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useGetProfile } from "@/hooks/useGetProfile";
import { useGetMyReports } from "@/hooks/useGetMyReports";
import type { Profile } from "@/types/user";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { PhoneNudge } from "@/components/profile/PhoneNudge";
import { MyReports } from "@/components/profile/MyReports";
import { EditProfileSheet } from "@/components/profile/EditProfileSheet";
import { LogoutButton } from "@/components/profile/LogoutButton";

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

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-5 pt-6 pb-32 sm:px-8 sm:pt-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <ProfileHeader
          name={user.name}
          lastname={user.lastname}
          photo={user.photo}
          subtitle={`Vecino de ${user.zone?.trim() || "Bernal"}`}
        />
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="border-input text-brand hover:bg-brand-soft flex h-[46px] items-center justify-center rounded-[14px] border-[1.5px] px-5 text-[15px] font-semibold transition-colors"
        >
          Editar perfil
        </button>
      </div>

      {!user.phonenumber?.trim() && (
        <PhoneNudge onAdd={() => setIsEditing(true)} />
      )}

      <MyReports reports={reports} isLoading={isLoadingReports} />

      <div className="border-t pt-6">
        <LogoutButton />
      </div>

      <EditProfileSheet
        open={isEditing}
        onOpenChange={setIsEditing}
        user={user}
      />
    </div>
  );
}
