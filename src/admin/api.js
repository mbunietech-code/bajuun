const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message =
      data.message || data.errors?.[0] || "Request failed";
    const error = new Error(message);
    error.status = res.status;
    error.data = data;
    throw error;
  }

  return data;
}

export async function apiLogin(username, password) {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message =
      data.errors?.username?.[0] ||
      data.message ||
      "Login failed. Check your credentials.";
    throw new Error(message);
  }

  return data;
}

export async function apiLogout(token) {
  const res = await fetch(`${API_URL}/logout`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    console.error("Logout API failed", res.status);
  }
}

export async function apiGetContent() {
  const data = await request("/content");
  return data.content || {};
}

export async function apiSaveContent(content, token) {
  if (!token) {
    throw new Error("Not authenticated");
  }

  const data = await request("/content", {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ content }),
  });

  return data;
}

export async function apiSaveMessage(msg) {
  const data = await request("/message", {
    method: "POST",
    body: JSON.stringify(msg),
  });

  return data;
}

export async function apiGetMessages(token) {
  if (!token) throw new Error("Not authenticated");

  const data = await request("/content/messages", {
    headers: { Authorization: `Bearer ${token}` },
  });

  return data.data || [];
}

export async function apiUpdateMessages(messages, token) {
  if (!token) throw new Error("Not authenticated");

  const data = await request("/messages", {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ messages }),
  });

  return data.messages || [];
}

export async function apiGetSmsSettings(token) {
  if (!token) throw new Error("Not authenticated");

  const data = await request("/sms/settings", {
    headers: { Authorization: `Bearer ${token}` },
  });

  return data.settings || {};
}

export async function apiSaveSmsSettings(settings, token) {
  if (!token) throw new Error("Not authenticated");

  const data = await request("/sms/settings", {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(settings),
  });

  return data.settings || settings;
}

export async function apiGetSmsBalance(token) {
  if (!token) throw new Error("Not authenticated");

  const data = await request("/sms/balance", {
    headers: { Authorization: `Bearer ${token}` },
  });

  return data;
}

export async function apiTestSms(settings, token) {
  if (!token) throw new Error("Not authenticated");

  const data = await request("/sms/test", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(settings),
  });

  return data;
}
