import { auth } from "@/lib/auth";
import { UserRole } from "@/db/schema/application";
import { NextRequest } from "next/server";

export type Permission = string;

export interface RolePermissions {
  [key in UserRole]: Permission[];
}

// Define permissions for each role (mirror of client-side permissions)
export const rolePermissions: RolePermissions = {
  admin: [
    "view:all_dashboards",
    "manage:users",
    "manage:programs",
    "view:analytics",
    "manage:system_settings",
    "view:audit_logs",
    "export:data",
  ],
  sales: [
    "view:sales_dashboard",
    "create:registrations",
    "edit:own_registrations",
    "view:schools",
    "create:schools",
    "view:programs",
    "view:reports",
  ],
  academic: [
    "view:academic_dashboard",
    "create:schedules",
    "edit:own_schedules",
    "view:registrations",
    "manage:student_data",
    "view:calendar",
    "edit:schedule_participants",
  ],
  implementation: [
    "view:implementation_dashboard",
    "create:tasks",
    "edit:own_tasks",
    "mark:tasks_complete",
    "view:schedules",
    "view:student_data",
    "upload:attachments",
  ],
  finance: [
    "view:finance_dashboard",
    "create:documents",
    "edit:own_documents",
    "generate:certificates",
    "generate:receipts",
    "generate:invoices",
    "print:documents",
    "view:financial_reports",
  ],
};

export async function getCurrentUser(request?: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request?.headers,
    });

    return session?.user || null;
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
}

export function hasPermission(userRole: UserRole, permission: Permission): boolean {
  return rolePermissions[userRole]?.includes(permission) || false;
}

export function hasAnyPermission(userRole: UserRole, permissions: Permission[]): boolean {
  return permissions.some(permission => hasPermission(userRole, permission));
}

export function hasAllPermissions(userRole: UserRole, permissions: Permission[]): boolean {
  return permissions.every(permission => hasPermission(userRole, permission));
}

export function canAccessRoute(userRole: UserRole, requiredRoles?: UserRole[]): boolean {
  if (!requiredRoles || requiredRoles.length === 0) {
    return true; // No specific role requirements
  }

  return requiredRoles.includes(userRole);
}

export function getUserPermissions(userRole: UserRole): Permission[] {
  return rolePermissions[userRole] || [];
}

// Server-side protection for API routes
export interface RequireAuthOptions {
  requiredRoles?: UserRole[];
  requiredPermissions?: Permission[];
  requireAll?: boolean;
  return401?: boolean; // Return 401 instead of redirect
}

export async function requireAuth(
  request: NextRequest,
  options: RequireAuthOptions = {}
) {
  const {
    requiredRoles,
    requiredPermissions = [],
    requireAll = false,
    return401 = false,
  } = options;

  const user = await getCurrentUser(request);

  if (!user || !user.isActive) {
    if (return401) {
      return { 
        error: "Unauthorized", 
        status: 401,
        user: null 
      };
    }
    
    return { 
      error: "Please sign in to continue", 
      status: 401,
      user: null 
    };
  }

  const userRole = user.role as UserRole;

  // Check role requirements
  if (requiredRoles && !canAccessRoute(userRole, requiredRoles)) {
    if (return401) {
      return { 
        error: "Insufficient permissions", 
        status: 403,
        user 
      };
    }
    
    return { 
      error: "You don't have permission to access this resource", 
      status: 403,
      user 
    };
  }

  // Check permission requirements
  if (requiredPermissions.length > 0) {
    const hasRequiredPermissions = requireAll
      ? hasAllPermissions(userRole, requiredPermissions)
      : hasAnyPermission(userRole, requiredPermissions);

    if (!hasRequiredPermissions) {
      if (return401) {
        return { 
          error: "Insufficient permissions", 
          status: 403,
          user 
        };
      }
      
      return { 
        error: "You don't have permission to perform this action", 
        status: 403,
        user 
      };
    }
  }

  return { user, status: 200 };
}

// Utility function for creating protected API route handlers
export function createProtectedRoute<T extends any[]>(
  handler: (request: NextRequest, user: any, ...args: T) => Promise<Response>,
  options: RequireAuthOptions = {}
) {
  return async (request: NextRequest, ...args: T): Promise<Response> => {
    const authResult = await requireAuth(request, options);
    
    if (authResult.error) {
      return new Response(
        JSON.stringify({ error: authResult.error }),
        { 
          status: authResult.status,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    try {
      return await handler(request, authResult.user, ...args);
    } catch (error) {
      console.error("Protected route error:", error);
      return new Response(
        JSON.stringify({ error: "Internal server error" }),
        { 
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }
  };
}