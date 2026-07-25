"use client";

import dynamic from "next/dynamic";
import { ErrorSuppressor } from "@/components/ErrorSuppressor";

export function ClientProviders() {
  return (
    <>
      {/* ErrorSuppressor must be eager — it needs to register event listeners
          before Supabase fires AbortError/lock-steal rejections on mount */}
      <ErrorSuppressor />
    </>
  );
}
