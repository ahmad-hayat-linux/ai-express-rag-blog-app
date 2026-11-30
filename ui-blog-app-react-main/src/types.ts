import type { ReactNode } from "react";
import { CHAT_ROLES } from "./constant";

export interface LoadingStateProps {
  label?: string;
}

export interface ProtectedRouteProps {
  children: ReactNode;
}

export interface PostCardProps {
  post: Post;
  index: number;
  duplicate?: boolean;
}

export interface User {
  id?: string;
  email?: string;
  name?: string;
}

export interface PostAuthor {
  name?: string;
  email?: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  createdAt?: string;
  User?: PostAuthor | null;
  user?: PostAuthor | null;
}

export interface ApiResponse<T> {
  success?: boolean;
  count?: number;
  data: T;
}

export interface LoginResponse {
  token: string;
  me: User;
}

export interface ApiErrorResponse {
  message?: string;
}

export interface PostSource {
  postId: string;
  title: string;
}

export interface AskResponse {
  answer: string;
  sources?: PostSource[];
}

export interface ChatMessage {
  role: typeof CHAT_ROLES.USER | typeof CHAT_ROLES.ASSISTANT;
  content: string;
}

export interface StreamChunk {
  text: string;
}

export const isStreamChunk = (value: unknown): value is StreamChunk => {
  return (
    typeof value === "object" &&
    value !== null &&
    "text" in value &&
    typeof value.text === "string"
  );
};

export const isUser = (value: unknown): value is User => {
  if (typeof value !== "object" || value === null) return false;

  const candidate = value as Record<string, unknown>;
  return (
    (candidate.email === undefined || typeof candidate.email === "string") &&
    (candidate.name === undefined || typeof candidate.name === "string") &&
    (candidate.id === undefined || typeof candidate.id === "string")
  );
};