export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
export const REQUEST_TIMEOUT_MS = 8000;

export const STREAM_PROTOCOL = {
  ABORT_ERROR_NAME: "AbortError",
};

export const REQUEST_FIELDS = {
  QUESTION: "question",
};

export const STREAM_FIELDS = {
  TEXT: "text",
};

export const CHAT_ROLES = {
  USER: "user",
  ASSISTANT: "assistant",
};

export const DATE_FORMATS: Record<string, Intl.DateTimeFormatOptions> = {
  CARD: { month: "short", day: "numeric", year: "numeric" },
  POST_DETAIL: { month: "long", day: "numeric", year: "numeric" },
};

export const POST_CAROUSEL = {
  DEFAULT_CARD_WIDTH_PX: 340,
  DEFAULT_GAP_PX: 18,
  CARD_SELECTOR: ".post-card",
  CARD_GROUP_SELECTOR: ".post-card-group",
  NO_TRANSFORM: "none",
};

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  POSTS: "/posts",
  POST_DETAIL_PATTERN: "/posts/:id",
  SEARCH: "/search",
  CHAT: "/chat",
  NOT_FOUND: "*",
};

export const API_ENDPOINTS = {
  LOGIN: "/auth/login",
  POSTS: "/posts/getAllPosts",
  POST_BY_ID: (id: string) => `/posts/getPostById/${id}`,
  ASK: "/ai/ask",
  ASK_STREAM: "/ai/ask-stream",
};

export const API_URLS = {
  ASK_STREAM: new URL(
    API_ENDPOINTS.ASK_STREAM,
    `${API_BASE_URL}`,
  ).toString(),
  SEARCH: new URL(
    API_ENDPOINTS.ASK,
    `${API_BASE_URL}`,
  ).toString(),
};

export const STORAGE_KEYS = {
  TOKEN: "token",
  USER: "user",
};

export const APP_STRINGS = {
  BRAND: "IntelliBlog",
};

export const NAVIGATION_STRINGS = {
  POSTS: "Posts",
  SEARCH: "Search",
  CHAT: "Chat",
  SIGN_OUT: "Sign out",
};

export const LOADING_STRINGS = {
  DEFAULT: "Loading...",
};

export const LOGIN_STRINGS = {
  REQUIRED_FIELDS_ERROR: "Both email and password are required.",
  FAILURE_FALLBACK: "Login failed. Check your email and password.",
  LOADING: "Signing in...",
  SUBTITLE: "Sign in to continue.",
  EMAIL_LABEL: "Email",
  EMAIL_PLACEHOLDER: "you@example.com",
  PASSWORD_LABEL: "Password",
  PASSWORD_PLACEHOLDER: "••••••••",
  SUBMIT: "Sign in",
};

export const POSTS_STRINGS = {
  TITLE: "Posts",
  LOADING: "Loading posts...",
  LOAD_ERROR: "Could not load posts.",
  EMPTY: "No posts yet.",
  REGION_LABEL: "Post listing",
  NAVIGATION_LABEL: "Post navigation",
  MOVE_LEFT: "Move posts left",
  MOVE_RIGHT: "Move posts right",
  MOVE_LEFT_ICON: "←",
  MOVE_RIGHT_ICON: "→",
};

export const ASK_STRINGS = {
  TITLE: "Ask about your posts",
  QUESTION_PLACEHOLDER: "Ask a question, e.g. What's discussed in the latest post?",
  SUBMIT: "Ask",
  SUBMITTING: "Asking...",
};

export const SEARCH_STRINGS = {
  LOAD_ERROR: "Could not get an answer. Try again.",
  LOADING: "Finding an answer...",
  SOURCES_LABEL: "Based on:",
  EMPTY: "No answer found for this question.",
};

export const CHAT_STRINGS = {
  EMPTY: "Ask a question about your posts to get started.",
  LOAD_ERROR: "Something went wrong while getting the answer.",
  STREAM_ERROR: "Stream request failed",
  MALFORMED_CHUNK_ERROR: "Received a malformed stream chunk",
  LOADING: "Generating answer...",
  SUBMIT: "Ask",
  SUBMITTING: "Asking...",
  STREAMING_MARKER: "…",
};

export const POST_DETAIL_COPY = {
  BACK_TO_POSTS: "← Back to posts",
  LOADING: "Loading post...",
  LOAD_ERROR: "Could not load this post.",
  EMPTY: "This post could not be found.",
  OWNER_LABEL: "Owner",
  UNKNOWN_OWNER: "Unknown owner",
};

export const POST_CARD_COPY = {
  LABEL: "POST",
  AUTHOR_LABEL: "Written by",
  UNKNOWN_AUTHOR: "Unknown author",
};