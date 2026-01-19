import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { LayoutDashboard, Users, Settings, LogOut } from "lucide-react";

const menus = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Users",
    path: "/users",
    icon: Users,
  },
  {
    title: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen border-r bg-background">
      <div className="p-4">
        <h1 className="text-xl font-bold">HRIL App</h1>
      </div>

      <Separator />

      <nav className="p-2 space-y-1">
        {menus.map((menu) => {
          const Icon = menu.icon;
          return (
            <NavLink
              key={menu.title}
              to={menu.path}
              className={({ isActive }) =>
                `flex item-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition
                    ${
                      isActive
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:bg-muted"
                    }`
              }
            >
              <Icon className="h-4 w-4" />
              {menu.title}
            </NavLink>
          );
        })}
      </nav>

      <Separator className="my-2" />

      <div className="p-2">
        <Button variant="ghost" className="w-full justify-start gap-3">
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </aside>
  );
}
