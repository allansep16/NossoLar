import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function RotaProtegida({ children }) {
  const { logado } = useAuth();
  if (!logado) return <Navigate to="/admin/login" replace />;
  return children;
}

export default RotaProtegida;
