import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function ProtectedRoute({ children }) {
  const user = useSelector((s) => s.auth.user ?? s.auth.currentUser ?? null);
  const location = useLocation();

  if (!user) {
    // Not logged in: go to the login page and remember where they wanted to go
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}