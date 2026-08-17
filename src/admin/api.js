const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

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
