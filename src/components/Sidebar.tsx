import { NavLink } from "@/components/NavLink";
import { Scale, LayoutDashboard, TruckIcon, FileText, Settings, PenTool } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Cân xe", href: "/weighing", icon: Scale },
  { name: "Quản lý xe", href: "/vehicles", icon: TruckIcon },
  { name: "Báo cáo", href: "/reports", icon: FileText },
  { name: "Chữ ký số", href: "/signatures", icon: PenTool },
  { name: "Cài đặt", href: "/settings", icon: Settings },
];

export const Sidebar = () => {
  return (
    <div className="hidden md:flex md:w-64 bg-sidebar border-r border-sidebar-border flex-col">
      <div className="p-4 lg:p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-sidebar-primary rounded-lg flex-shrink-0">
            <Scale className="w-5 h-5 lg:w-6 lg:h-6 text-sidebar-primary-foreground" />
          </div>
          <div className="min-w-0">
            <h1 className="text-base lg:text-lg font-bold text-sidebar-foreground truncate">TruckScale</h1>
            <p className="text-xs text-sidebar-foreground/60 truncate">Hệ thống cân xe tải</p>
          </div>
        </div>
      </div>
      
      <nav className="p-3 lg:p-4 space-y-1 flex-1 overflow-y-auto">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors text-sm lg:text-base min-h-[44px]"
            )}
            activeClassName="bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary"
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            <span className="font-medium truncate">{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};
