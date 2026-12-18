"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import React, { ReactNode } from "react";
import { HttpError } from "@/app/lib/actions";

const HOUR = 60 * 60 * 1000;
const MAX_RETRIES = 3;

const shouldRetry = (failureCount: number, error: Error) => {
  if (failureCount >= MAX_RETRIES) return false;
  if (error instanceof HttpError) return error.status === 429 || error.status >= 500;
  return true;
};

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: HOUR,
      gcTime: 24 * HOUR,
      refetchOnWindowFocus: false,
      retry: shouldRetry,
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 8000),
    },
  },
});

export const Providers: React.FC<{ children: ReactNode }> = ({ children }) => (
  <QueryClientProvider client={queryClient}>
    {children}
    {process.env.NODE_ENV === "development" && <ReactQueryDevtools />}
  </QueryClientProvider>
);
