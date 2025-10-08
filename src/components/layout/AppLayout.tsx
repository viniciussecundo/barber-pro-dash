import { ReactNode, useState } from "react";
import { AppSidebar } from "./AppSidebar";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex-1 overflow-auto lg:ml-0">
        {/* Mobile header */}
        <div className="lg:hidden bg-sidebar border-b border-sidebar-border p-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-sidebar-accent text-sidebar-foreground hover:text-foreground transition-colors"
            >
              <i className="ri-menu-line text-xl"></i>
            </button>
            <h1 className="text-lg font-bold text-foreground font-pacifico">
              BarberPro
            </h1>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <i className="ri-user-line text-primary-foreground text-sm"></i>
            </div>
          </div>
        </div>

        {/* Page content */}
        {children}
      </main>
    </div>
  );
}
