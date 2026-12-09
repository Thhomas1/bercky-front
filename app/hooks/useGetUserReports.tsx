import { useQuery } from "@tanstack/react-query";
import type { Report } from "@/types/report";

export const useGetUserReports = (userId: number) => {
  return useQuery({
    queryKey: ["user-reports", userId],
    queryFn: async (): Promise<Report[]> => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/users/${userId}/reports`,
      );
      if (!res.ok) throw new Error("Error al cargar los reportes del usuario");
      return res.json();
    },
    enabled: !!userId,
  });
};
