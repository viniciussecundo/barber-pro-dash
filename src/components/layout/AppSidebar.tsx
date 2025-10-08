import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

interface AppSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { title: "Dashboard", url: "/", icon: "ri-dashboard-line" },
  { title: "Agendamentos", url: "/agendamentos", icon: "ri-calendar-line" },
  { title: "Clientes", url: "/clientes", icon: "ri-user-line" },
  { title: "Serviços", url: "/servicos", icon: "ri-scissors-line" },
  { title: "Agenda", url: "/agenda", icon: "ri-calendar-check-line" },
  { title: "UI Kit", url: "/ui-kit", icon: "ri-palette-line" },
];

export function AppSidebar({ isOpen, onClose }: AppSidebarProps) {
  return (
    <>
      {/* Overlay mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 lg:z-auto transform transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="bg-sidebar border-r border-sidebar-border w-64 min-h-screen flex flex-col">
          {/* Logo header */}
          <div className="p-4 border-b border-sidebar-border">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-foreground font-pacifico">
                BarberPro
              </h1>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-sidebar-accent text-sidebar-foreground hover:text-foreground transition-colors lg:hidden"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.url}>
                  <NavLink
                    to={item.url}
                    end={item.url === "/"}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn(
                        "w-full flex items-center px-3 py-3 lg:py-2 rounded-lg transition-colors text-left",
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground"
                      )
                    }
                  >
                    <i className={cn(item.icon, "text-lg lg:text-base")}></i>
                    <span className="ml-3">{item.title}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* User profile */}
          <div className="p-4 border-t border-sidebar-border">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <i className="ri-user-line text-primary-foreground"></i>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-foreground">Profissional</p>
                <p className="text-xs text-sidebar-foreground">barbeiro@email.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
