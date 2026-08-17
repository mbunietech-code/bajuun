import React, { useState } from "react";
import {
  Smartphone,
  Monitor,
  Clock,
  Trash2,
  Activity,
} from "lucide-react";
import { getAnalytics, clearAnalytics } from "../analytics.js";
import "../css/Logs.css";

function Logs() {
  const [analytics, setAnalytics] = useState(getAnalytics());

  const handleClear = () => {
    clearAnalytics();
    setAnalytics(getAnalytics());
  };

  const logs = analytics.logs || [];
  const devices = analytics.uniqueDevices || [];

  return (
    <div className="logs-page">
      <div className="logs-summary">
        <div>
          <h2>Activity Logs</h2>
          <p>Kila mtu anayeingia kwenye site anarekodiwa hapa.</p>
        </div>

        <button
          className="logs-clear"
          type="button"
          onClick={handleClear}
        >
          <Trash2 size={15} /> Futa Logs
        </button>
      </div>

      <div className="logs-stats">
        <div className="logs-stat">
          <strong>{analytics.totalVisits || 0}</strong>
          <span>Total Visits</span>
        </div>
        <div className="logs-stat">
          <strong>{devices.length}</strong>
          <span>Unique Devices</span>
        </div>
        <div className="logs-stat">
          <strong>{analytics.lastVisit || "—"}</strong>
          <span>Last Visit</span>
        </div>
      </div>

      <div className="logs-columns">
        <div className="logs-devices">
          <h3>
            <Monitor size={16} /> Devices
          </h3>

          {devices.length === 0 ? (
            <p className="logs-empty">
              Hakuna devices bado. Tembelea site yako (www) kurekodi.
            </p>
          ) : (
            <div className="logs-device-list">
              {devices.map((d) => (
                <div className="logs-device" key={d.id}>
                  <div className="logs-device-icon">
                    {d.type === "Mobile" ? (
                      <Smartphone size={16} />
                    ) : (
                      <Monitor size={16} />
                    )}
                  </div>
                  <div className="logs-device-info">
                    <strong>
                      {d.type} · {d.os} · {d.browser}
                    </strong>
                    <span>
                      {d.screen} px · Visits: {d.count}
                    </span>
                    <span className="logs-device-id">
                      ID: {d.id}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="logs-list">
          <h3>
            <Activity size={16} /> Recent Activity
          </h3>

          {logs.length === 0 ? (
            <p className="logs-empty">
              Hakuna activity bado.
            </p>
          ) : (
            <div className="logs-timeline">
              {logs.map((log, index) => (
                <div className="logs-entry" key={index}>
                  <div className="logs-entry-icon">
                    <Clock size={14} />
                  </div>
                  <div className="logs-entry-info">
                    <strong>
                      {log.device}
                    </strong>
                    <span>
                      Alitembelea page <code>{log.page}</code>
                    </span>
                    <span className="logs-entry-time">
                      {log.time} · {log.screen} · {log.deviceId}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Logs;