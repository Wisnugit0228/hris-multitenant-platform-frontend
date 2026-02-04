import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  LayoutDashboard,
  Users,
  Settings,
  LogOut,
  RulerDimensionLine,
  Key,
  IdCardLanyard,
  Building2,
  GlobeLock,
  Building,
} from "lucide-react";
import Employees from "@/pages/employees/Employees";

import axios from "axios";

const menus = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
    roles: ["admin", "super admin", "employee"],
  },
  {
    title: "Tenants",
    path: "/tenants",
    icon: Building2,
    roles: ["super admin"],
  },
  {
    title: "Roles Global",
    path: "/roles-global",
    icon: GlobeLock,
    roles: ["super admin"],
  },
  {
    title: "Departements",
    path: "/departements",
    icon: Building,
    roles: ["hrd"],
  },
  {
    title: "Roles",
    path: "/roles",
    icon: RulerDimensionLine,
    roles: ["admin"],
  },
  {
    title: "Permissions",
    path: "/permissions",
    icon: Key,
    roles: ["super admin"],
  },
  {
    title: "Employees",
    path: "/employees",
    icon: IdCardLanyard,
    roles: ["admin"],
  },
  {
    title: "Users",
    path: "/users",
    icon: Users,
    roles: ["admin"],
  },
  {
    title: "Settings",
    path: "/settings",
    icon: Settings,
    roles: ["admin"],
  },
];

const getRoles = () => JSON.parse(localStorage.getItem("roles") || "[]");

const hasRole = (allowedRoles) =>
  getRoles().some((r) => allowedRoles.includes(r.name));

export default function Sidebar() {
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      await axios.delete(`${import.meta.env.VITE_BASE_URL}/logout`, {
        withCredentials: true,
      });

      localStorage.removeItem("accessToken");

      // ⬇️ lempar ke login

      navigate("/login", { replace: true });
      localStorage.removeItem("accessToken");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <aside className="w-64 min-h-screen border-r bg-background">
      <div className="p-4">
        <h1 className="text-xl font-bold">HRIL App</h1>
      </div>

      <Separator />

      <nav className="p-2 space-y-1">
        {menus
          .filter((menu) => hasRole(menu.roles))
          .map((menu) => {
            const Icon = menu.icon;
            return (
              <NavLink
                key={menu.title}
                to={menu.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition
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
        <Button
          variant="ghost"
          className="w-full justify-start gap-3"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </aside>
  );
}
