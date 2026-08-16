import React from "react";
import { Search, Bell, LogOut } from "lucide-react";

const AdminNavbar = ({ pageTitle, onLogout }) => {
  return (
    <header className="admin-navbar">
      <div className="admin-navbar-heading">
        <h1>{pageTitle}</h1>
        <p>Welcome back, Amiri Bajuun</p>
      </div>

      <div className="admin-navbar-right">
        <div className="admin-navbar-search">
          <Search size={18} />
          <input type="text" placeholder="Search..." />
        </div>

        <button className="admin-navbar-notification">
          <Bell size={19} />
          <span className="admin-notification-dot"></span>
        </button>

        <div className="admin-navbar-profile">
          <div className="admin-profile-avatar">A</div>
          <div className="admin-profile-info">
            <strong>Amiri Bajuun</strong>
            <span>Administrator</span>
          </div>
        </div>

        <button
          className="admin-navbar-logout"
          type="button"
          onClick={onLogout}
        >
          <LogOut size={17} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default AdminNavbar;