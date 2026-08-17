import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  House,
  Wrench,
  BriefcaseBusiness,
  User,
  Phone,
  MessageSquare,
  Users,
  Activity,
  Settings,
  LogOut,
  ChevronRight,
  X,
  Palette,
  ScrollText,
} from "lucide-react";
import { clearAuth, getAuthToken } from "../ProtectedRoute.jsx";
import { apiLogout } from "../api.js";

const Sidebar = ({ activePage = "Dashboard", mobileOpen, onClose }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const token = getAuthToken();

    if (token) {
      try {
        await apiLogout(token);
      } catch (err) {
        console.error("Logout API failed", err);
      }
    }

    clearAuth();
    navigate("/admin/login", { replace: true });
  };
  const menuItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      to: "/admin/dashboard",
    },
    {
      label: "Home",
      icon: House,
      to: "/admin/home",
    },
    {
      label: "Service",
      icon: Wrench,
      to: "/admin/service",
    },
    {
      label: "Projects",
      icon: BriefcaseBusiness,
      to: "/admin/projects",
    },
    {
      label: "About",
      icon: User,
      to: "/admin/about",
    },
    {
      label: "Contact",
      icon: Phone,
      to: "/admin/contact",
    },
    {
      label: "Colours",
      icon: Palette,
      to: "/admin/colours",
    },
  ];

  const dataItems = [
    {
      label: "Messages",
      icon: MessageSquare,
      to: "/admin/messages",
    },
    {
      label: "Clients",
      icon: Users,
      to: "/admin/clients",
    },
    {
      label: "Website Status",
      icon: Activity,
      to: "/admin/website-status",
    },
    {
      label: "Activity Logs",
      icon: ScrollText,
      to: "/admin/logs",
    },
    {
      label: "Settings",
      icon: Settings,
      to: "/admin/settings",
    },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={onClose}
        />
      )}

      <aside
        className={`admin-sidebar ${
          mobileOpen ? "admin-sidebar-open" : ""
        }`}
      >
        {/* Sidebar Header */}
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <span>CMS</span>
          </div>

          <button
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="sidebar-navigation">

          {/* MENU */}
          <div className="sidebar-section">
            <p className="sidebar-section-title">
              MENU
            </p>

            <div className="sidebar-menu">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = activePage === item.label;

                return (
                  <Link
                    to={item.to}
                    key={item.label}
                    className={`sidebar-item ${
                      active ? "active" : ""
                    }`}
                    onClick={onClose}
                  >
                    <span className="sidebar-icon">
                      <Icon size={18} strokeWidth={2} />
                    </span>

                    <span className="sidebar-label">
                      {item.label}
                    </span>

                    {active && (
                      <ChevronRight
                        className="sidebar-active-arrow"
                        size={15}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* DATA */}
          <div className="sidebar-section data-section">
            <p className="sidebar-section-title">
              DATA
            </p>

            <div className="sidebar-menu">
              {dataItems.map((item) => {
                const Icon = item.icon;
                const active = activePage === item.label;

                return (
                  <Link
                    to={item.to}
                    key={item.label}
                    className={`sidebar-item ${
                      active ? "active" : ""
                    }`}
                    onClick={onClose}
                  >
                    <span className="sidebar-icon">
                      <Icon size={18} strokeWidth={2} />
                    </span>

                    <span className="sidebar-label">
                      {item.label}
                    </span>

                    {active && (
                      <ChevronRight
                        className="sidebar-active-arrow"
                        size={15}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Bottom Area */}
        <div className="sidebar-bottom">

      

          {/* Optional Settings */}
          <div className="sidebar-footer-links">

          

            <button
              type="button"
              className="sidebar-footer-item logout-item"
              onClick={handleLogout}
            >
              <LogOut size={17} />
              <span>Logout</span>
            </button>

          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;