import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import Loader from "./Loader";

// <ProtectedRoute> = must be logged in.  <ProtectedRoute admin> = must be an admin too.
const ProtectedRoute = ({ children, admin = false }) => {
  const { Authuser, isAdmin, authLoading, profileLoading } = useAuth();
  if (authLoading || (admin && Authuser && profileLoading)) return <Loader />;
  if (!Authuser) return <Navigate to="/Login" replace />;
  if (admin && !isAdmin) return <Navigate to="/" replace />;
  return children;
};

export default ProtectedRoute;
