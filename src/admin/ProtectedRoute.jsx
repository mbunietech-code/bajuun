import { Navigate, Outlet, useLocation } from "react-router-dom";

export function isAuthenticated() {
  return localStorage.getItem("bajuun_admin_logged_in") === "true";
}

export function getAuthToken() {
  return localStorage.getItem("bajuun_admin_token") || "";
}

export function clearAuth() {
  localStorage.removeItem("bajuun_admin_logged_in");
  localStorage.removeItem("bajuun_admin_token");
  localStorage.removeItem("bajuun_admin_user");
}

function ProtectedRoute() {
  const location = useLocation();

  if (!isAuthenticated()) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;