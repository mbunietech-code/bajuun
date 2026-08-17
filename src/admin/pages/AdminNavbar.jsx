import React from "react";
import { useNavigate } from "react-router-dom";
import { Search, Bell, LogOut } from "lucide-react";
import { clearAuth, getAuthToken } from "../ProtectedRoute.jsx";
import { apiLogout } from "../api.js";

const AdminNavbar = ({ pageTitle }) => {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("bajuun_admin_user") || "{}"
  );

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

  const avatarLetter = (user.name || "A").charAt(0).toUpperCase();

  return (
    <header className="admin-navbar">
      <div className="admin-navbar-heading">
        <h1>{pageTitle}</h1>
        <p>
          Welcome back, {user.name || "Administrator"}
        </p>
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
          <div className="admin-profile-avatar">{avatarLetter}</div>
          <div className="admin-profile-info">
            <strong>{user.name || "Amiri Bajuun"}</strong>
            <span>{user.email || "Administrator"}</span>
          </div>
        </div>

        <button
          className="admin-navbar-logout"
          type="button"
          onClick={handleLogout}
        >
          <LogOut size={17} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default AdminNavbar;