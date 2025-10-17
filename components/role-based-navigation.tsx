"use client";

import { usePermissions } from "@/hooks/use-permissions";
import { UserRole } from "@/db/schema/application";
import { 
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  DollarSign,
  Settings,
  School,
  BookOpen,
  CheckSquare,
  TrendingUp
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  permissions?: string[];
  roles?: UserRole[];
  badge?: string;
}

const navItems: NavItem[] = [
  // Admin navigation
  {
    title: "Admin Dashboard",
    href: "/dashboard/admin",
    icon: Settings,
    roles: ["admin"],
    permissions: ["view:all_dashboards"],
  },
  {
    title: "User Management",
    href: "/dashboard/admin/users",
    icon: Users,
    roles: ["admin"],
    permissions: ["manage:users"],
  },
  {
    title: "Program Management",
    href: "/dashboard/admin/programs",
    icon: BookOpen,
    roles: ["admin"],
    permissions: ["manage:programs"],
  },
  {
    title: "System Analytics",
    href: "/dashboard/admin/analytics",
    icon: TrendingUp,
    roles: ["admin"],
    permissions: ["view:analytics"],
  },

  // Sales navigation
  {
    title: "Sales Dashboard",
    href: "/dashboard/sales",
    icon: LayoutDashboard,
    roles: ["admin", "sales"],
    permissions: ["view:sales_dashboard"],
  },
  {
    title: "Registrations",
    href: "/dashboard/sales/registrations",
    icon: FileText,
    roles: ["admin", "sales"],
    permissions: ["create:registrations"],
  },
  {
    title: "Schools",
    href: "/dashboard/sales/schools",
    icon: School,
    roles: ["admin", "sales"],
    permissions: ["view:schools"],
  },
  {
    title: "Reports",
    href: "/dashboard/sales/reports",
    icon: TrendingUp,
    roles: ["admin", "sales"],
    permissions: ["view:reports"],
  },

  // Academic navigation
  {
    title: "Academic Dashboard",
    href: "/dashboard/academic",
    icon: LayoutDashboard,
    roles: ["admin", "academic"],
    permissions: ["view:academic_dashboard"],
  },
  {
    title: "Schedule Calendar",
    href: "/dashboard/academic/calendar",
    icon: Calendar,
    roles: ["admin", "academic"],
    permissions: ["view:calendar"],
  },
  {
    title: "Student Management",
    href: "/dashboard/academic/students",
    icon: Users,
    roles: ["admin", "academic"],
    permissions: ["manage:student_data"],
  },

  // Implementation navigation
  {
    title: "Implementation Dashboard",
    href: "/dashboard/implementation",
    icon: LayoutDashboard,
    roles: ["admin", "implementation"],
    permissions: ["view:implementation_dashboard"],
  },
  {
    title: "Tasks",
    href: "/dashboard/implementation/tasks",
    icon: CheckSquare,
    roles: ["admin", "implementation"],
    permissions: ["create:tasks"],
  },
  {
    title: "Schedule View",
    href: "/dashboard/implementation/schedule",
    icon: Calendar,
    roles: ["admin", "implementation"],
    permissions: ["view:schedules"],
  },

  // Finance navigation
  {
    title: "Finance Dashboard",
    href: "/dashboard/finance",
    icon: LayoutDashboard,
    roles: ["admin", "finance"],
    permissions: ["view:finance_dashboard"],
  },
  {
    title: "Documents",
    href: "/dashboard/finance/documents",
    icon: FileText,
    roles: ["admin", "finance"],
    permissions: ["create:documents"],
  },
  {
    title: "Financial Reports",
    href: "/dashboard/finance/reports",
    icon: DollarSign,
    roles: ["admin", "finance"],
    permissions: ["view:financial_reports"],
  },

  // Common navigation for all authenticated users
  {
    title: "Main Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    permissions: ["view:all_dashboards"],
  },
];

export function RoleBasedNavigation() {
  const { userRole, hasPermission, canAccessRoute, isAuthenticated } = usePermissions();
  const pathname = usePathname();

  if (!isAuthenticated) {
    return null;
  }

  // Filter navigation items based on user permissions and roles
  const filteredNavItems = navItems.filter(item => {
    if (item.permissions) {
      return hasPermission(item.permissions[0] as any); // Check first permission as representative
    }
    if (item.roles) {
      return canAccessRoute(item.roles);
    }
    return true;
  });

  // Group items by section
  const groupedItems = filteredNavItems.reduce((groups, item) => {
    let section = "General";
    
    if (item.href.includes("/admin/")) section = "Administration";
    else if (item.href.includes("/sales/")) section = "Sales";
    else if (item.href.includes("/academic/")) section = "Academic";
    else if (item.href.includes("/implementation/")) section = "Implementation";
    else if (item.href.includes("/finance/")) section = "Finance";

    if (!groups[section]) groups[section] = [];
    groups[section].push(item);
    return groups;
  }, {} as Record<string, NavItem[]>);

  return (
    <nav className="space-y-6">
      {Object.entries(groupedItems).map(([section, items]) => (
        <div key={section}>
          <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            {section}
          </h3>
          <div className="mt-2 space-y-1">
            {items.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors",
                    isActive ? "bg-accent text-accent-foreground" : "transparent"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  <span className="flex-1">{item.title}</span>
                  {item.badge && (
                    <span className="ml-auto text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}