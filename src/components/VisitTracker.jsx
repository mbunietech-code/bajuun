import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { recordVisit } from "../admin/analytics.js";

function VisitTracker() {
  const location = useLocation();

  useEffect(() => {
    recordVisit(location.pathname);
  }, [location.pathname]);

  return null;
}

export default VisitTracker;
