"use client";

import { TranscriptContent } from "@/components/transcript/TranscriptContent";
import { Suspense } from "react";

export default function TranscriptPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] flex-col items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="mt-4 text-lg font-medium">Loading...</p>
        </div>
      }
    >
      <TranscriptContent />
    </Suspense>
  );
}
