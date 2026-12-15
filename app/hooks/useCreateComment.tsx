import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supa";
import type { CommentKind } from "@/types/comment";

interface CreateCommentParams {
  content: string;
  kind?: CommentKind;
  place?: string;
  seen_at?: string;
  photo?: File;
}

export const useCreateComment = (reportId: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: CreateCommentParams) => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;

      if (!session?.access_token) {
        throw new Error("Debes iniciar sesión para comentar");
      }
      const { photo, ...fields } = params;
      const body = new FormData();
      for (const [key, value] of Object.entries(fields)) {
        if (value !== undefined) body.append(key, value);
      }
      if (photo) body.append("imageFile", photo);

      const res = await fetch(`${apiUrl}/comments/${reportId}/comments`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
        body,
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(
          errorData?.error ||
            errorData?.message ||
            `Error del servidor: Status ${res.status}`,
        );
      }

      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["comments", reportId],
      });
    },
  });
};
