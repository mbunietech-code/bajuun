import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./pages/Sidebar.jsx";
import AdminNavbar from "./pages/AdminNavbar.jsx";
import "./css/sidebar.css";
import "./css/dashboard.css";
import "./css/admin.css";

const TITLES = {
  "/admin/dashboard": "Dashboard",
  "/admin/home": "Home",
  "/admin/service": "Service",
  "/admin/projects": "Projects",
  "/admin/about": "About",
  "/admin/contact": "Contact",
  "/admin/messages": "Messages",
  "/admin/clients": "Clients",
  "/admin/website-status": "Website Status",
  "/admin/colours": "Colours",
  "/admin/logs": "Activity Logs",
  "/admin/settings": "Settings",
};

function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const pageTitle = TITLES[location.pathname] || "Dashboard";

  return (
    <div className="admin-layout">
      <Sidebar
        activePage={pageTitle}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <main className="admin-content">
        <button
          className="admin-mobile-toggle"
          type="button"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          ☰
        </button>

        <AdminNavbar pageTitle={pageTitle} />

        <div className="admin-content-area">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;