import { NextRequest, NextResponse } from "next/server";
import { auth } from "./lib/auth";
import { UserRole } from "@/db/schema/application";

export type ProtectedRoute = {
  path: string;
  roles?: UserRole[];
  requireAuth?: boolean;
};

const protectedRoutes: ProtectedRoute[] = [
  // Admin only routes
  {
    path: "/dashboard/admin",
    roles: ["admin"],
    requireAuth: true,
  },
  // Role-specific dashboard routes
  {
    path: "/dashboard/sales",
    roles: ["admin", "sales"],
    requireAuth: true,
  },
  {
    path: "/dashboard/academic",
    roles: ["admin", "academic"],
    requireAuth: true,
  },
  {
    path: "/dashboard/implementation",
    roles: ["admin", "implementation"],
    requireAuth: true,
  },
  {
    path: "/dashboard/finance",
    roles: ["admin", "finance"],
    requireAuth: true,
  },
  // General dashboard (requires any auth)
  {
    path: "/dashboard",
    requireAuth: true,
  },
];

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if current path matches any protected route
  const matchedRoute = protectedRoutes.find(route => 
    pathname.startsWith(route.path)
  );

  // If no route match, continue
  if (!matchedRoute) {
    return NextResponse.next();
  }

  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    // If authentication required but no session, redirect to sign-in
    if (matchedRoute.requireAuth && !session?.user) {
      const signInUrl = new URL("/sign-in", request.url);
      signInUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(signInUrl);
    }

    // If session exists but user is inactive, redirect to sign-in
    if (session?.user && !session.user.isActive) {
      const signInUrl = new URL("/sign-in", request.url);
      signInUrl.searchParams.set("error", "account_inactive");
      return NextResponse.redirect(signInUrl);
    }

    // Check role-based access
    if (matchedRoute.roles && session?.user) {
      const userRole = session.user.role as UserRole;
      
      if (!matchedRoute.roles.includes(userRole)) {
        // User doesn't have required role, redirect to appropriate dashboard
        const redirectPath = getRoleBasedRedirectPath(userRole);
        const redirectUrl = new URL(redirectPath, request.url);
        return NextResponse.redirect(redirectUrl);
      }
    }

    return NextResponse.next();
  } catch (error) {
    console.error("Middleware error:", error);
    // If auth check fails, redirect to sign-in
    const signInUrl = new URL("/sign-in", request.url);
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }
}

function getRoleBasedRedirectPath(role: UserRole): string {
  switch (role) {
    case "admin":
      return "/dashboard/admin";
    case "sales":
      return "/dashboard/sales";
    case "academic":
      return "/dashboard/academic";
    case "implementation":
      return "/dashboard/implementation";
    case "finance":
      return "/dashboard/finance";
    default:
      return "/dashboard";
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};