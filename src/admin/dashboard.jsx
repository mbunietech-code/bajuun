import React from "react";
import { Link } from "react-router-dom";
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
import { useContent } from "./ContentContext.jsx";
import { getAnalytics } from "./analytics.js";

import "./css/dashboard.css";

const Dashboard = () => {
  const { content } = useContent();
  const analytics = getAnalytics();

  const projectCount = content.projects?.projects?.length || 0;
  const serviceCount = content.services?.services?.length || 0;
  const messageCount = content.messages?.length || 0;
  const clientCount = content.clients?.length || 0;
  const totalVisits = analytics.totalVisits || 0;
  const uniqueDevices = analytics.uniqueDevices?.length || 0;

  const stats = [
    {
      title: "Total Projects",
      value: String(projectCount),
      description: "Active projects",
      icon: BriefcaseBusiness,
    },
    {
      title: "Total Services",
      value: String(serviceCount),
      description: "Available services",
      icon: Building2,
    },
    {
      title: "Messages",
      value: String(messageCount),
      description: "New inquiries",
      icon: MessageSquare,
    },
    {
      title: "Clients",
      value: String(clientCount),
      description: "Total clients",
      icon: Users,
    },
    {
      title: "Site Visits",
      value: String(totalVisits),
      description: `${uniqueDevices} unique devices`,
      icon: TrendingUp,
    },
  ];

  const projects = content.projects?.projects || [];

  const projectRows = projects.map((p) => ({
    id: `#PRJ-${String(p.id).padStart(4, "0")}`,
    title: p.title,
    client: p.category || "—",
    status: p.category || "Active",
    type: p.category === "Mobile Apps" ? "success"
      : p.category === "Design" ? "pending"
      : "progress",
    date: "—",
  }));

  const logs = analytics.logs || [];
  const quickActivities = logs.slice(0, 4).map((log) => ({
    title: `${log.device}`,
    span: `Visited ${log.page}`,
    time: log.time,
    icon: log.type === "visit" ? "visit" : "default",
  }));

  return (
    <div className="dashboard-page">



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

            <Link className="view-all-btn" to="/admin/projects">
              View All
              <ArrowUpRight size={16} />
            </Link>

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

                {projectRows.map((item) => (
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

            {quickActivities.length === 0 ? (
              <div className="activity-item">
                <div className="activity-icon green">
                  <CheckCircle2 size={17} />
                </div>
                <div className="activity-text">
                  <strong>No activity yet</strong>
                  <span>Visitors will appear here</span>
                </div>
              </div>
            ) : (
              quickActivities.map((a, i) => (
                <div className="activity-item" key={i}>
                  <div className={`activity-icon ${i % 2 === 0 ? "green" : "blue"}`}>
                    <CheckCircle2 size={17} />
                  </div>
                  <div className="activity-text">
                    <strong>{a.title}</strong>
                    <span>{a.span}</span>
                    <small>{a.time}</small>
                  </div>
                </div>
              ))
            )}

          </div>


          <Link className="activity-view-btn" to="/admin/logs">
            View All Activity
            <ArrowUpRight size={15} />
          </Link>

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

            <Link to="/admin/projects">
              <BriefcaseBusiness size={19} />
              <span>Add Project</span>
              <ArrowUpRight size={15} />
            </Link>

            <Link to="/admin/service">
              <Building2 size={19} />
              <span>Add Service</span>
              <ArrowUpRight size={15} />
            </Link>

            <Link to="/admin/messages">
              <MessageSquare size={19} />
              <span>View Messages</span>
              <ArrowUpRight size={15} />
            </Link>

            <Link to="/admin/clients">
              <Users size={19} />
              <span>Manage Clients</span>
              <ArrowUpRight size={15} />
            </Link>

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
              <strong>{totalVisits.toLocaleString()}</strong>
              <small>Total visits</small>
            </div>

            <div className="overview-item">
              <span>Device Visits</span>
              <strong>{uniqueDevices.toLocaleString()}</strong>
              <small>Unique devices</small>
            </div>

            <div className="overview-item">
              <span>Contact Requests</span>
              <strong>{messageCount.toLocaleString()}</strong>
              <small>Messages received</small>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Dashboard;