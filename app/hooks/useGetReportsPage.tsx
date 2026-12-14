import { useInfiniteQuery } from "@tanstack/react-query";
import { Report } from "@/types/report";
import { Status } from "@/types/enums";

const PAGE_SIZE = 10;

// pages of PAGE_SIZE, newest first; the back's cursor is the last id we already have
export const useGetReportsPage = (status: Status | null) => {
  return useInfiniteQuery({
    queryKey: ["reports", "page", status],
    initialPageParam: undefined as number | undefined,
    queryFn: async ({ pageParam }): Promise<Report[]> => {
      const params = new URLSearchParams({ limit: String(PAGE_SIZE) });
      if (pageParam) params.set("cursor", String(pageParam));
      if (status) params.set("status", status);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/reports?${params}`,
      );
      if (!res.ok) {
        throw new Error("Error al cargar los reportes");
      }
      return await res.json();
    },
    // a short page means there's nothing after it
    getNextPageParam: (lastPage) =>
      lastPage.length < PAGE_SIZE ? undefined : lastPage.at(-1)?.id,
  });
};
