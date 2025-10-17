"use client";

import { usePermissions } from "@/hooks/use-permissions";
import { RoleBasedNavigation } from "@/components/role-based-navigation";
import { AuthButtons } from "@/components/auth-buttons";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard,
  Users,
  Settings,
  LogOut
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export function DashboardLayout({ children, title, subtitle }: DashboardLayoutProps) {
  const { user, isAuthenticated, userRole } = usePermissions();
  const pathname = usePathname();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Authentication Required</h1>
          <p className="text-muted-foreground mb-4">Please sign in to access the dashboard</p>
          <AuthButtons />
        </div>
      </div>
    );
  }

  const getRoleDisplayInfo = () => {
    switch (userRole) {
      case "admin":
        return { 
          color: "bg-red-500", 
          label: "Administrator",
          description: "Full system access"
        };
      case "sales":
        return { 
          color: "bg-blue-500", 
          label: "Sales Representative",
          description: "Registrations and schools"
        };
      case "academic":
        return { 
          color: "bg-green-500", 
          label: "Academic Coordinator",
          description: "Schedules and students"
        };
      case "implementation":
        return { 
          color: "bg-orange-500", 
          label: "Implementation Specialist",
          description: "Tasks and completion"
        };
      case "finance":
        return { 
          color: "bg-purple-500", 
          label: "Finance Manager",
          description: "Documents and billing"
        };
      default:
        return { 
          color: "bg-gray-500", 
          label: "User",
          description: "Limited access"
        };
    }
  };

  const roleInfo = getRoleDisplayInfo();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="flex items-center gap-2">
                <LayoutDashboard className="h-6 w-6" />
                <span className="font-bold text-xl">Training Dashboard</span>
              </Link>
              {title && (
                <div className="hidden md:block">
                  <span className="text-muted-foreground">/</span>
                  <span className="ml-2">{title}</span>
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${roleInfo.color}`} />
                <div className="hidden sm:block">
                  <p className="text-sm font-medium">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{roleInfo.label}</p>
                </div>
              </div>
              
              <Button variant="ghost" size="sm" asChild>
                <Link href="/sign-out">
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Link>
              </Button>
            </div>
          </div>
          
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-2">{subtitle}</p>
          )}
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Sidebar Navigation */}
          <aside className="w-64 hidden lg:block">
            <div className="sticky top-6">
              <div className="mb-6 p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-8 h-8 rounded-full ${roleInfo.color} flex items-center justify-center text-white text-sm font-bold`}>
                    {user?.name?.charAt(0)?.toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">{roleInfo.description}</p>
                  </div>
                </div>
              </div>
              
              <RoleBasedNavigation />
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}