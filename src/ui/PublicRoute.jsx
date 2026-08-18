import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

function PublicRoute({ children }) {
  const token = localStorage.getItem('accessToken');
  const userType = localStorage.getItem('userType');

  if (!token) {
    return children;
  }

  try {
    const decoded = jwtDecode(token);

    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('userType');

      return children;
    }

    if (userType === 'SUPER_ADMIN') {
      return <Navigate to="/admin" replace />;
    }

    if (userType === 'MARKETER') {
      return <Navigate to="/" replace />;
    }

    return children;
  } catch {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userType');

    return children;
  }
}

export default PublicRoute;
