import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function RefreshHandler({ setIsAuthenticated }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Check if token exists in localStorage
    if (localStorage.getItem("token")) {
      setIsAuthenticated(true);

      // If user is logged in and trying to access Login or Signup,
      // redirect them to Home
      if (
        location.pathname === "/" ||
        location.pathname === "/login" ||
        location.pathname === "/signup"
      ) {
        navigate("/home", { replace: false });
      }
    }
  }, [location, navigate, setIsAuthenticated]);

  return null; // This component doesn't render anything UI-wise
}

export default RefreshHandler;
