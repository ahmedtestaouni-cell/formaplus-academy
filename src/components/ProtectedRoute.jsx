
import { Navigate, Outlet } from 'react-router-dom';

function ProtectedRoute({ roles }) {
  const utilisateur = JSON.parse(
    localStorage.getItem('utilisateur')
  );

  if (!utilisateur) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(utilisateur.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
