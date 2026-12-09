import { User } from "./user";

export interface CommentAuthor {
  id: number;
  name: string;
}

export type CommentKind = "comentario" | "avistamiento";

export interface Comment {
  id: number;
  content: string;
  report_id: number;
  user: User;
  createdat: string;
  photo: string | null;
  kind?: CommentKind | null;
  place?: string | null;
  seen_at?: string | null;
  lat?: number | null;
  lng?: number | null;
}
