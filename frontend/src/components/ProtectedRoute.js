import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRole }) => {
  // Check the browser's memory to see if they logged in
  const currentUserRole = localStorage.getItem('userRole');

  // If no one is logged in, kick them back to the login page
  if (!currentUserRole) {
    return <Navigate to="/" replace />;
  }

  // Optional: If they are logged in but trying to access the wrong dashboard
  if (allowedRole && currentUserRole !== allowedRole) {
    // Kick a receptionist trying to view the admin page back to their own page
    return <Navigate to={`/${currentUserRole}`} replace />;
  }

  // If they pass the checks, let them in!
  return children;
};

export default ProtectedRoute;