
import { Outlet } from "react-router-dom";
import Sidebar from "../sidebar/Sidebar";
import Header from "../header/Header";
import Breadcrumbs from "../../ui/breadcrumbs/Breadcrumbs";
import { useState } from "react";

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      {/* Main Layout */}
      <div
        className={`min-h-screen min-w-0 flex-1 transition-all duration-300 ${
          collapsed ? "ml-20" : "ml-64"
        }`}
      >
        <Header />

        <main className="w-full min-w-0 p-6">
          {/* <Breadcrumbs /> */}

          <div className="mt-6 w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
