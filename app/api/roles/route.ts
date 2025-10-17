import { createProtectedRoute } from "@/lib/permissions";
import { UserRole } from "@/db/schema/application";

export const GET = createProtectedRoute(
  async (request: NextRequest, currentUser) => {
    const roles = Object.values(UserRole).map(role => ({
      value: role,
      label: role.charAt(0).toUpperCase() + role.slice(1),
      description: getRoleDescription(role),
    }));

    return new Response(
      JSON.stringify({ roles }),
      { headers: { "Content-Type": "application/json" } }
    );
  },
  {
    requiredRoles: ["admin"],
    requiredPermissions: ["manage:users"],
    return401: true,
  }
);

function getRoleDescription(role: UserRole): string {
  switch (role) {
    case "admin":
      return "Full system access and user management";
    case "sales":
      return "Create registrations and manage schools";
    case "academic":
      return "Create schedules and manage student data";
    case "implementation":
      return "Manage tasks and track completion";
    case "finance":
      return "Generate documents and manage financial records";
    default:
      return "";
  }
}