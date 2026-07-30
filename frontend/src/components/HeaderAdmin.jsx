import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function HeaderAdmin() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const sair = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header-admin">
      <span className="logo">🏡 Nosso Lar — Painel Admin</span>
      <nav>
        <Link to="/admin">Residentes</Link>
        <Link to="/admin/atividades">Atividades</Link>
        <Link to="/admin/mensagens">Mensagens</Link>
        <button className="btn-sair" onClick={sair}>Sair</button>
      </nav>
    </header>
  );
}

export default HeaderAdmin;
