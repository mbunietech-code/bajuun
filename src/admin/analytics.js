const ANALYTICS_KEY = "bajuun_analytics_v1";
const MAX_LOGS = 200;

function defaultAnalytics() {
  return {
    totalVisits: 0,
    uniqueDevices: [],
    lastVisit: null,
    logs: [],
  };
}

function loadAnalytics() {
  try {
    const saved = localStorage.getItem(ANALYTICS_KEY);
    if (saved) {
      return { ...defaultAnalytics(), ...JSON.parse(saved) };
    }
  } catch (e) {
    console.error("Failed to load analytics", e);
  }
  return defaultAnalytics();
}

function saveAnalytics(data) {
  try {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Failed to save analytics", e);
  }
}

function getDeviceInfo() {
  const ua = navigator.userAgent || "";
  const platform = navigator.platform || "";
  const screen = `${window.screen.width}x${window.screen.height}`;
  const cores = navigator.hardwareConcurrency || "";
  const memory = navigator.deviceMemory || "";
  const touch = navigator.maxTouchPoints || 0;

  let type = "Desktop";
  if (/Mobi|Android|iPhone|iPad/i.test(ua) || touch > 1) {
    type = "Mobile";
  }

  let os = "Unknown OS";
  if (/Windows/i.test(ua)) os = "Windows";
  else if (/Android/i.test(ua)) os = "Android";
  else if (/iPhone|iPad|iOS/i.test(ua)) os = "iOS";
  else if (/Mac/i.test(ua)) os = "macOS";
  else if (/Linux/i.test(ua)) os = "Linux";

  let browser = "Unknown Browser";
  if (/Edg\//i.test(ua)) browser = "Edge";
  else if (/Chrome\//i.test(ua)) browser = "Chrome";
  else if (/Firefox\//i.test(ua)) browser = "Firefox";
  else if (/Safari\//i.test(ua)) browser = "Safari";
  else if (/OPR\//i.test(ua)) browser = "Opera";

  const signature = [platform, screen, cores, memory, touch].join("|");

  return {
    userAgent: ua,
    platform,
    screen,
    type,
    os,
    browser,
    signature,
  };
}

function hashDevice(signature) {
  let h = 0;
  for (let i = 0; i < signature.length; i++) {
    h = (h << 5) - h + signature.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h).toString(16).toUpperCase();
}

export function recordVisit(page) {
  const data = loadAnalytics();
  const device = getDeviceInfo();
  const deviceId = hashDevice(device.signature);
  const now = new Date();
  const dateStr = now.toLocaleString();

  data.totalVisits = (data.totalVisits || 0) + 1;

  const existing = data.uniqueDevices.find((d) => d.id === deviceId);
  if (existing) {
    existing.count = (existing.count || 0) + 1;
    existing.lastSeen = dateStr;
  } else {
    data.uniqueDevices.push({
      id: deviceId,
      ...device,
      count: 1,
      firstSeen: dateStr,
      lastSeen: dateStr,
    });
  }

  data.lastVisit = dateStr;

  data.logs.unshift({
    type: "visit",
    page: page || "unknown",
    deviceId,
    device: `${device.type} - ${device.os} - ${device.browser}`,
    screen: device.screen,
    time: dateStr,
  });

  if (data.logs.length > MAX_LOGS) {
    data.logs.length = MAX_LOGS;
  }

  saveAnalytics(data);
  return data;
}

export function clearAnalytics() {
  localStorage.removeItem(ANALYTICS_KEY);
}

export function getAnalytics() {
  return loadAnalytics();
}
