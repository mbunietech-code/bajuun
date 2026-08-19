import React, { useEffect, useState } from "react";
import {
  Globe,
  Database,
  Server,
  CheckCircle2,
  XCircle,
  Smartphone,
  Monitor,
  MousePointerClick,
} from "lucide-react";
import { getAnalytics } from "../analytics.js";
import { apiGetContent } from "../api.js";
import "../css/WebsiteStatus.css";

function WebsiteStatus() {
  const analytics = getAnalytics();
  const devices = analytics.uniqueDevices || [];

  const [apiOnline, setApiOnline] = useState(null);

  useEffect(() => {
    let active = true;

    apiGetContent()
      .then(() => active && setApiOnline(true))
      .catch(() => active && setApiOnline(false));

    return () => {
      active = false;
    };
  }, []);

  const statuses = [
    {
      label: "Website Online",
      detail: "http://localhost:5175",
      online: true,
      icon: Globe,
    },
    {
      label: "Database (MySQL)",
      detail: "Content na messages zinahifadhiwa kwenye database",
      online: true,
      icon: Database,
    },
    {
      label: "API Connection",
      detail: apiOnline === null
        ? "Inaangaliwa..."
        : apiOnline
          ? "http://localhost:8000/api"
          : "API haipatikani",
      online: apiOnline === true,
      icon: Server,
    },
    {
      label: "Dev Server",
      detail: "Vite dev server running",
      online: true,
      icon: CheckCircle2,
    },
  ];

  const mobileCount = devices.filter((d) => d.type === "Mobile").length;
  const desktopCount = devices.filter((d) => d.type === "Desktop").length;

  return (
    <div className="website-status-page">
      <div className="status-summary">
        <h2>Website Status</h2>
        <p>
          {statuses.filter((s) => s.online).length} / {statuses.length} systems online
        </p>
      </div>

      <div className="status-grid">
        {statuses.map((item, index) => {
          const Icon = item.icon;
          const checking = apiOnline === null && item.label === "API Connection";

          return (
            <div className="status-card" key={index}>
              <div className={`status-icon ${item.online ? "online" : "offline"}`}>
                <Icon size={22} />
              </div>

              <div className="status-info">
                <strong>{item.label}</strong>
                <span>{item.detail}</span>
                <span className={`status-badge ${item.online ? "online" : "offline"}`}>
                  {checking ? (
                    "Checking..."
                  ) : item.online ? (
                    <>
                      <CheckCircle2 size={13} /> Online
                    </>
                  ) : (
                    <>
                      <XCircle size={13} /> Offline
                    </>
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="status-visits">
        <h3>
          <MousePointerClick size={17} /> Site Visits
        </h3>

        <div className="visits-grid">
          <div className="visit-card">
            <span className="visit-card-icon">
              <MousePointerClick size={18} />
            </span>
            <strong>{analytics.totalVisits || 0}</strong>
            <span>Total Visits</span>
          </div>

          <div className="visit-card">
            <span className="visit-card-icon">
              <Smartphone size={18} />
            </span>
            <strong>{devices.length}</strong>
            <span>Unique Devices</span>
          </div>

          <div className="visit-card">
            <span className="visit-card-icon">
              <Smartphone size={18} />
            </span>
            <strong>{mobileCount}</strong>
            <span>Mobile Devices</span>
          </div>

          <div className="visit-card">
            <span className="visit-card-icon">
              <Monitor size={18} />
            </span>
            <strong>{desktopCount}</strong>
            <span>Desktop Devices</span>
          </div>
        </div>

        {devices.length > 0 && (
          <div className="visits-device-list">
            <p className="visits-device-title">
              Devices zilizotembelea site:
            </p>
            {devices.map((d) => (
              <div className="visits-device" key={d.id}>
                <span className="visits-device-type">
                  {d.type === "Mobile" ? (
                    <Smartphone size={13} />
                  ) : (
                    <Monitor size={13} />
                  )}{" "}
                  {d.type}
                </span>
                <span>
                  {d.os} · {d.browser} · {d.screen}
                </span>
                <span className="visits-device-id">
                  {d.id}
                </span>
                <strong>{d.count} visits</strong>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default WebsiteStatus;