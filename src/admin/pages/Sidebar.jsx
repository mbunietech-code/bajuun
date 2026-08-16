import React from "react";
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
} from "lucide-react";

const Sidebar = ({ activePage = "Dashboard", onNavigate, mobileOpen, onClose }) => {
  const menuItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Home",
      icon: House,
    },
    {
      label: "Service",
      icon: Wrench,
    },
    {
      label: "Projects",
      icon: BriefcaseBusiness,
    },
    {
      label: "About",
      icon: User,
    },
    {
      label: "Contact",
      icon: Phone,
    },
  ];

  const dataItems = [
    {
      label: "Messages",
      icon: MessageSquare,
    },
    {
      label: "Clients",
      icon: Users,
    },
    {
      label: "Website Status",
      icon: Activity,
    },
    {
      label: "Settings",
      icon: Settings,
    },
  ];

  const handleNavigation = (label) => {
    if (onNavigate) {
      onNavigate(label);
    }
  };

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
                  <button
                    key={item.label}
                    className={`sidebar-item ${
                      active ? "active" : ""
                    }`}
                    onClick={() => handleNavigation(item.label)}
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
                  </button>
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
                  <button
                    key={item.label}
                    className={`sidebar-item ${
                      active ? "active" : ""
                    }`}
                    onClick={() => handleNavigation(item.label)}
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
                  </button>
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
              className="sidebar-footer-item logout-item"
              onClick={() => handleNavigation("Logout")}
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