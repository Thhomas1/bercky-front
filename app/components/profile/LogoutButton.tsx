"use client";

import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";
import { supabase } from "@/lib/supa";

export const LogoutButton = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    queryClient.clear();
    router.refresh();
    router.push("/");
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="text-lost flex items-center gap-2 text-[15px] font-semibold hover:underline"
    >
      <LogOut className="size-[18px]" strokeWidth={2} />
      Cerrar sesión
    </button>
  );
};

export default LogoutButton;
