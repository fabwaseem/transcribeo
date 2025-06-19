"use client";
import { SessionProvider } from "next-auth/react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Toaster } from "@/components/ui/sonner";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider>
      {children}
      <Toaster />
      <GoogleAnalytics gaId="G-8HVHEH5B2T" />
    </SessionProvider>
  );
};

export default Providers;
