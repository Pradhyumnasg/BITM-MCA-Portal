"use client";

import { useEffect } from "react";

const SUPPRESSED_STRINGS = [
  'AuthRetryableFetchError',
  'Failed to fetch',
  'steal',
  'Lock broken',
  'AbortError',
  'Error fetching materials',
  'lms_content',
  'PGRST100',
];

function isSuppressed(...args: any[]): boolean {
  for (const arg of args) {
    if (typeof arg === 'string') {
      if (SUPPRESSED_STRINGS.some(s => arg.includes(s))) return true;
    }
    if (arg instanceof Error) {
      if (
        SUPPRESSED_STRINGS.some(s => arg.message?.includes(s)) ||
        SUPPRESSED_STRINGS.some(s => arg.name?.includes(s))
      ) return true;
    }
    if (arg && typeof arg === 'object') {
      if (
        SUPPRESSED_STRINGS.some(s => arg.message?.includes(s)) ||
        SUPPRESSED_STRINGS.some(s => arg.name?.includes(s))
      ) return true;
    }
  }
  return false;
}

export function ErrorSuppressor() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Suppress console.error noise
    const originalConsoleError = console.error;
    console.error = (...args: any[]) => {
      if (isSuppressed(...args)) return;
      originalConsoleError.apply(console, args);
    };

    // 2. Suppress unhandled promise rejections (AbortError comes through here)
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (isSuppressed(event.reason)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };

    // 3. Suppress window-level errors
    const handleError = (event: ErrorEvent) => {
      if (isSuppressed(event.error, event.message)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };

    window.addEventListener('unhandledrejection', handleUnhandledRejection, true);
    window.addEventListener('error', handleError, true);

    return () => {
      console.error = originalConsoleError;
      window.removeEventListener('unhandledrejection', handleUnhandledRejection, true);
      window.removeEventListener('error', handleError, true);
    };
  }, []);

  return null;
}
