
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileBarChart,
  CheckSquare,
  BriefcaseBusiness,
  PanelLeftClose,
  PanelLeftOpen,
  Mail
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Reports", path: "/reports", icon: FileBarChart },
  { name: "Tasks", path: "/tasks", icon: CheckSquare },
  { name: "Cases", path: "/cases", icon: BriefcaseBusiness },
  { name: "Mails", path:"/mails", icon: Mail}
];

export default function Sidebar({collapsed,setCollapsed}) {
  return (
    <aside
  className={`fixed top-0 left-0 h-screen z-50
  bg-[#102A43] text-white flex flex-col
  transition-all duration-300 ${
    collapsed ? "w-20" : "w-64"
  }`}
>
      {/* Logo and Toggle */}
      <div className="flex items-center justify-between px-5 py-6 border-b border-white/10">
        {!collapsed && (
          <div>
            <h1 className="text-3xl font-extrabold tracking-wider">
              IQM
            </h1>
            <p className="text-xs text-blue-200 mt-1">
              Inquiry Management
            </p>
          </div>
        )}

        {collapsed && (
          <h1 className="text-2xl font-extrabold">IQM</h1>
        )}
      </div>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="mx-4 mt-4 p-2 rounded-lg hover:bg-white/10 transition-colors self-end"
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? (
          <PanelLeftOpen size={20} />
        ) : (
          <PanelLeftClose size={20} />
        )}
      </button>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-2">
        {!collapsed && (
          <p className="text-xs font-semibold text-blue-300 uppercase tracking-wider px-3 mb-4">
            Menu
          </p>
        )}

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              title={collapsed ? item.name : ""}
              className={({ isActive }) =>
                `flex items-center ${
                  collapsed ? "justify-center" : "gap-3"
                } px-3 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-blue-100 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={20} />

              {!collapsed && (
                <span className="font-medium text-sm">
                  {item.name}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="px-6 py-4 border-t border-white/10">
          <p className="text-xs text-blue-300">
            IQM Management System
          </p>
        </div>
      )}
    </aside>
  );
}
