import { Outlet } from "react-router-dom";
import Sidebar from "../sidebar/Sidebar";
import Header from "../header/Header";
import Breadcrumbs from "../../ui/breadcrumbs/Breadcrumbs";

export default function AppLayout() {
  return (
    <div className="min-h-screen flex">
      <Sidebar />

      <div className="flex-1">
        <Header />

        <main className="p-6">
          <Breadcrumbs />

          <div className="mt-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}