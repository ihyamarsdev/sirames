import { useSession } from "@/lib/auth-client";
import { UserRole } from "@/db/schema/application";

export type Permission = string;

export interface RolePermissions {
  [key in UserRole]: Permission[];
}

// Define permissions for each role
const rolePermissions: RolePermissions = {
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

export function usePermissions() {
  const { data: session } = useSession();
  const userRole = session?.user?.role as UserRole;

  const hasPermission = (permission: Permission): boolean => {
    if (!userRole || !session?.user?.isActive) {
      return false;
    }

    return rolePermissions[userRole]?.includes(permission) || false;
  };

  const hasAnyPermission = (permissions: Permission[]): boolean => {
    return permissions.some(permission => hasPermission(permission));
  };

  const hasAllPermissions = (permissions: Permission[]): boolean => {
    return permissions.every(permission => hasPermission(permission));
  };

  const canAccessRoute = (requiredRoles?: UserRole[]): boolean => {
    if (!userRole || !session?.user?.isActive) {
      return false;
    }

    if (!requiredRoles || requiredRoles.length === 0) {
      return true; // No specific role requirements
    }

    return requiredRoles.includes(userRole);
  };

  const getUserPermissions = (): Permission[] => {
    if (!userRole || !session?.user?.isActive) {
      return [];
    }

    return rolePermissions[userRole] || [];
  };

  return {
    userRole,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    canAccessRoute,
    getUserPermissions,
    isAuthenticated: !!session?.user,
    isActive: session?.user?.isActive ?? false,
  };
}

// Permission-based component wrapper
export interface WithPermissionsProps {
  permission?: Permission;
  permissions?: Permission[];
  requireAll?: boolean;
  roles?: UserRole[];
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

export function WithPermissions({
  permission,
  permissions = [],
  requireAll = false,
  roles,
  fallback = null,
  children,
}: WithPermissionsProps) {
  const { hasPermission, hasAnyPermission, hasAllPermissions, canAccessRoute } = usePermissions();

  let hasAccess = false;

  if (permission) {
    hasAccess = hasPermission(permission);
  } else if (permissions.length > 0) {
    hasAccess = requireAll 
      ? hasAllPermissions(permissions)
      : hasAnyPermission(permissions);
  } else if (roles) {
    hasAccess = canAccessRoute(roles);
  } else {
    hasAccess = true; // No specific requirements
  }

  return <>{hasAccess ? children : fallback}</>;
}