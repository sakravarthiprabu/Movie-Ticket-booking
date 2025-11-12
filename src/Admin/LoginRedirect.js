// Admin/LoginRedirect.js
import React from "react";
import { Navigate } from "react-router-dom";

const LoginRedirect = () => {
  return <Navigate to="/admin-login" replace />;
};

export default LoginRedirect;
