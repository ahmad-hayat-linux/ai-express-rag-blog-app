import axios from "axios";
import type { ApiErrorResponse } from "../types";

export const getErrorMessage = (err: unknown, fallback: string): string => {
  if (axios.isAxiosError<ApiErrorResponse>(err)) {
    return err.response?.data?.message || fallback;
  }
  return fallback;
};
