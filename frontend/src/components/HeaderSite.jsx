import { Link } from 'react-router-dom';

function HeaderSite() {
  return (
    <header className="header-site">
      <Link to="/" className="logo">🏡 Nosso Lar</Link>
      <nav>
        <Link to="/">Início</Link>
        <Link to="/sobre">Sobre</Link>
        <Link to="/servicos">Serviços</Link>
        <Link to="/contato">Contato</Link>
        <Link to="/admin/login" className="link-admin">Acesso restrito</Link>
      </nav>
    </header>
  );
}

export default HeaderSite;
