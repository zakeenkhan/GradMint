import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface CompanyRouteProps {
  children: React.ReactNode;
}

const CompanyRoute: React.FC<CompanyRouteProps> = ({ children }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (user?.role !== 'company') return <Navigate to="/" replace />;

  return <>{children}</>;
};

export default CompanyRoute;
