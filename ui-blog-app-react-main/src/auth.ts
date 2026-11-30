import { STORAGE_KEYS } from "./constant";
import { isUser, type User } from "./types";

export const login = (token: string, user: User): void => {
  localStorage.setItem(STORAGE_KEYS.TOKEN, token);
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
};

export const logout = (): void => {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
};

export const getToken = (): string | null => {
  return localStorage.getItem(STORAGE_KEYS.TOKEN);
};

export const getUser = (): User | null => {
  const raw = localStorage.getItem(STORAGE_KEYS.USER);
  if (!raw) return null;

  try {
    const user: unknown = JSON.parse(raw);
    return isUser(user) ? user : null;
  } catch {
    logout();
    return null;
  }
};