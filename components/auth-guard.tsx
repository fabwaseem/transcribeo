"use client";

import type React from "react";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSession } from "next-auth/react";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === "loading") {
      setIsLoading(true);
    } else {
      setIsLoading(false);
    }
  }, [status]);

  useEffect(() => {
    // Auth routes that don't require authentication
    const authRoutes = ["/login", "/signup"];

    // Check if the current route is an auth route
    const isAuthRoute = authRoutes.includes(pathname);

    if (status === "unauthenticated") {
      // If user is not authenticated and the route is not an auth route, redirect to login
      if (!session && !isAuthRoute) {
        router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
      }

      if (session && isAuthRoute) {
        router.push("/");
      }
    }
  }, [session, status, pathname, router]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // For auth routes, only render children if user is not authenticated
  // For protected routes, only render children if user is authenticated
  const authRoutes = ["/login", "/signup"];
  const isAuthRoute = authRoutes.includes(pathname);

  if (isAuthRoute && session) return null;
  if (!isAuthRoute && !session) return null;

  return <>{children}</>;
}
