import React from "react";
import {
  Users,
  Building2,
  BriefcaseBusiness,
  MessageSquare,
  Search,
  Bell,
  MoreHorizontal,
  ArrowUpRight,
  Clock3,
  CheckCircle2,
  CircleAlert,
  TrendingUp,
} from "lucide-react";

import "./css/dashboard.css";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Projects",
      value: "24",
      description: "Active projects",
      icon: BriefcaseBusiness,
      trend: "+12.5%",
    },
    {
      title: "Total Services",
      value: "12",
      description: "Available services",
      icon: Building2,
      trend: "+8.2%",
    },
    {
      title: "Messages",
      value: "48",
      description: "New inquiries",
      icon: MessageSquare,
      trend: "+18.4%",
    },
    {
      title: "Clients",
      value: "156",
      description: "Total clients",
      icon: Users,
      trend: "+10.1%",
    },
  ];

  const activities = [
    {
      id: "#PRJ-1024",
      title: "Portfolio Website",
      client: "Benjamin William Mkapa High School",
      status: "Completed",
      date: "16 Aug 2026",
      type: "success",
    },
    {
      id: "#PRJ-1023",
      title: "Business Website",
      client: "CMS",
      status: "In Progress",
      date: "15 Aug 2026",
      type: "progress",
    },
    {
      id: "#PRJ-1022",
      title: "School Management System",
      client: "BW MHS",
      status: "Pending",
      date: "14 Aug 2026",
      type: "pending",
    },
    {
      id: "#PRJ-1021",
      title: "Mobile Application",
      client: "Private Client",
      status: "Completed",
      date: "12 Aug 2026",
      type: "success",
    },
    {
      id: "#PRJ-1020",
      title: "CMS Development",
      client: "CMS",
      status: "In Progress",
      date: "10 Aug 2026",
      type: "progress",
    },
  ];

  return (
    <div className="dashboard-page">

      {/* =================================
          TOP HEADER
      ================================= */}
      <header className="dashboard-header">

        <div className="dashboard-heading">
          <h1>Dashboard</h1>
          <p>
            Welcome back! Here's what's happening
            with your portfolio today.
          </p>
        </div>

        <div className="dashboard-header-right">

          {/* Search */}
          <div className="dashboard-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search..."
            />
          </div>

          {/* Notification */}
          <button className="dashboard-notification">
            <Bell size={19} />
            <span className="notification-dot"></span>
          </button>

          {/* Profile */}
          <div className="dashboard-profile">

            <div className="profile-avatar">
              A
            </div>

            <div className="profile-info">
              <strong>Amiri Bajuun</strong>
              <span>Administrator</span>
            </div>

          </div>

        </div>
      </header>


      {/* =================================
          STATISTICS
      ================================= */}
      <section className="dashboard-stats">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              className="dashboard-stat-card"
              key={stat.title}
            >

              <div className="stat-card-top">

                <div className="stat-icon">
                  <Icon size={20} />
                </div>

                <button className="stat-more">
                  <MoreHorizontal size={18} />
                </button>

              </div>

              <div className="stat-content">

                <span className="stat-title">
                  {stat.title}
                </span>

                <h2>
                  {stat.value}
                </h2>

                <div className="stat-bottom">

                  <span className="stat-description">
                    {stat.description}
                  </span>

                  <span className="stat-trend">
                    <TrendingUp size={13} />
                    {stat.trend}
                  </span>

                </div>

              </div>

            </div>
          );
        })}

      </section>


      {/* =================================
          MAIN DASHBOARD GRID
      ================================= */}
      <section className="dashboard-grid">

        {/* =================================
            RECENT PROJECTS
        ================================= */}
        <div className="dashboard-panel projects-panel">

          <div className="panel-header">

            <div>
              <h2>Recent Projects</h2>
              <p>
                Latest projects and activities
              </p>
            </div>

            <button className="view-all-btn">
              View All
              <ArrowUpRight size={16} />
            </button>

          </div>


          {/* Table */}
          <div className="dashboard-table-wrapper">

            <table className="dashboard-table">

              <thead>
                <tr>
                  <th>Project ID</th>
                  <th>Project</th>
                  <th>Client</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>

                {activities.map((item) => (
                  <tr key={item.id}>

                    <td>
                      <span className="project-id">
                        {item.id}
                      </span>
                    </td>

                    <td>
                      <div className="project-name">
                        {item.title}
                      </div>
                    </td>

                    <td>
                      <span className="client-name">
                        {item.client}
                      </span>
                    </td>

                    <td>

                      <span
                        className={`status-badge ${item.type}`}
                      >

                        {item.type === "success" && (
                          <CheckCircle2 size={14} />
                        )}

                        {item.type === "progress" && (
                          <Clock3 size={14} />
                        )}

                        {item.type === "pending" && (
                          <CircleAlert size={14} />
                        )}

                        {item.status}

                      </span>

                    </td>

                    <td>
                      <span className="project-date">
                        {item.date}
                      </span>
                    </td>

                    <td>
                      <button className="table-more">
                        <MoreHorizontal size={18} />
                      </button>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>


        {/* =================================
            QUICK ACTIVITY
        ================================= */}
        <div className="dashboard-panel activity-panel">

          <div className="panel-header">

            <div>
              <h2>Quick Activity</h2>
              <p>
                Recent system activity
              </p>
            </div>

            <button className="panel-icon-btn">
              <MoreHorizontal size={18} />
            </button>

          </div>


          <div className="activity-list">

            <div className="activity-item">

              <div className="activity-icon green">
                <CheckCircle2 size={17} />
              </div>

              <div className="activity-text">
                <strong>
                  Project completed
                </strong>

                <span>
                  Portfolio website was completed
                </span>

                <small>
                  20 minutes ago
                </small>
              </div>

            </div>


            <div className="activity-item">

              <div className="activity-icon blue">
                <MessageSquare size={17} />
              </div>

              <div className="activity-text">
                <strong>
                  New message
                </strong>

                <span>
                  You received a new inquiry
                </span>

                <small>
                  1 hour ago
                </small>
              </div>

            </div>


            <div className="activity-item">

              <div className="activity-icon orange">
                <Clock3 size={17} />
              </div>

              <div className="activity-text">
                <strong>
                  Project in progress
                </strong>

                <span>
                  CMS project updated
                </span>

                <small>
                  3 hours ago
                </small>
              </div>

            </div>


            <div className="activity-item">

              <div className="activity-icon purple">
                <Users size={17} />
              </div>

              <div className="activity-text">
                <strong>
                  New client
                </strong>

                <span>
                  A new client was added
                </span>

                <small>
                  Yesterday
                </small>
              </div>

            </div>

          </div>


          <button className="activity-view-btn">
            View All Activity
            <ArrowUpRight size={15} />
          </button>

        </div>

      </section>


      {/* =================================
          LOWER SECTION
      ================================= */}
      <section className="dashboard-lower-grid">

        {/* Quick Actions */}
        <div className="dashboard-panel quick-actions-panel">

          <div className="panel-header">
            <div>
              <h2>Quick Actions</h2>
              <p>
                Manage your website quickly
              </p>
            </div>
          </div>

          <div className="quick-actions">

            <button>
              <BriefcaseBusiness size={19} />
              <span>Add Project</span>
              <ArrowUpRight size={15} />
            </button>

            <button>
              <Building2 size={19} />
              <span>Add Service</span>
              <ArrowUpRight size={15} />
            </button>

            <button>
              <MessageSquare size={19} />
              <span>View Messages</span>
              <ArrowUpRight size={15} />
            </button>

            <button>
              <Users size={19} />
              <span>Manage Clients</span>
              <ArrowUpRight size={15} />
            </button>

          </div>

        </div>


        {/* Website Overview */}
        <div className="dashboard-panel overview-panel">

          <div className="panel-header">

            <div>
              <h2>Website Overview</h2>
              <p>
                Current portfolio statistics
              </p>
            </div>

          </div>

          <div className="overview-items">

            <div className="overview-item">
              <span>Page Views</span>
              <strong>12,480</strong>
              <small>+14.8%</small>
            </div>

            <div className="overview-item">
              <span>Project Views</span>
              <strong>4,280</strong>
              <small>+9.4%</small>
            </div>

            <div className="overview-item">
              <span>Contact Requests</span>
              <strong>186</strong>
              <small>+21.6%</small>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Dashboard;