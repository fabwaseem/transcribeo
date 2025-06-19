import { auth } from "@/auth";
import { NextResponse } from "next/server";

const AUTH_ROUTES = ["/signin", "/signup"];

export default auth((req) => {
  console.log(req.auth);
  const isLoggedIn = !!req.auth;
  const isAuthRoute = AUTH_ROUTES.includes(req.nextUrl.pathname);

  if (isAuthRoute) {
    if (isLoggedIn) {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  return NextResponse.next();
});

// Optionally, don't invoke Middleware on some paths
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
