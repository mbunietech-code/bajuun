import React, { useState } from "react";
import Sidebar from "./pages/Sidebar.jsx";
import AdminNavbar from "./pages/AdminNavbar.jsx";
import Dashboard from "./dashboard.jsx";
import Home from "./pages/Home.jsx";
import Service from "./pages/Service.jsx";
import Projects from "./pages/Projects.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Messages from "./pages/Messages.jsx";
import Clients from "./pages/Clients.jsx";
import WebsiteStatus from "./pages/WebsiteStatus.jsx";
import Settings from "./pages/Settings.jsx";
import "./css/sidebar.css";
import "./css/dashboard.css";
import "./css/admin.css";

function AdminLayout() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderPage = () => {
    switch (activePage) {
      case "Home":
        return <Home />;
      case "Service":
        return <Service />;
      case "Projects":
        return <Projects />;
      case "About":
        return <About />;
      case "Contact":
        return <Contact />;
      case "Messages":
        return <Messages />;
      case "Clients":
        return <Clients />;
      case "Website Status":
        return <WebsiteStatus />;
      case "Settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="admin-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={(label) => {
          setActivePage(label);
          setMobileOpen(false);
        }}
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

        <AdminNavbar
          pageTitle={activePage}
          onLogout={() => setActivePage("Dashboard")}
        />

        <div className="admin-content-area">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;