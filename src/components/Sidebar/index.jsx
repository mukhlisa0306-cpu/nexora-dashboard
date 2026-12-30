import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ChartNoAxesCombined,
  Users,
  Settings,
} from "lucide-react";

import "./style.css";

function Sidebar() {
  const menu = [
    { name: "Overview", path: "/", icon: LayoutDashboard },
    { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
    { name: "Customers", path: "/customers", icon: Users },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span>N</span>
        Nexora
      </div>

      <p className="menu-title">MAIN MENU</p>

      <nav className="sidebar-menu">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "menu-item active" : "menu-item"
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <p>© 2026 Nexora</p>
        <span>Analytics Dashboard</span>
      </div>
    </aside>
  );
}

export default Sidebar;