import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface AdminRouteProps {
  children: React.ReactNode;
}

const AdminRoute: React.FC<AdminRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAuth();

  // For demo purposes, allow any authenticated user to access admin
  // In production, you would check for admin role: user?.role === 'admin'
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // For now, allow all authenticated users to access admin panel
  // In production, add proper role checking:
  // if (user?.role !== 'admin') {
  //   return <Navigate to="/dashboard" replace />;
  // }

  return <>{children}</>;
};

export default AdminRoute;
