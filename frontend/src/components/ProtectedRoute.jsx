import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  // Futuristic loading spinner
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center gap-4 relative overflow-hidden">
        {/* Neon blur nodes */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-cyan-500/10 blur-[100px]" />
        
        {/* Ticking ring spinner */}
        <div className="w-16 h-16 rounded-full border-2 border-slate-800 border-t-cyan-400 animate-spin shadow-[0_0_15px_rgba(0,240,255,0.2)]" />
        
        <span className="text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase animate-pulse">
          Syncing Session...
        </span>
      </div>
    );
  }

  // Redirect to login if unauthenticated
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Redirect to base home if admin restrictions failed
  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
