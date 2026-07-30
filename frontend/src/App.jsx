import { Routes, Route, useLocation } from 'react-router-dom';
import HeaderSite from './components/HeaderSite.jsx';
import HeaderAdmin from './components/HeaderAdmin.jsx';
import RotaProtegida from './components/RotaProtegida.jsx';

import Home from './pages/site/Home.jsx';
import Sobre from './pages/site/Sobre.jsx';
import Servicos from './pages/site/Servicos.jsx';
import Contato from './pages/site/Contato.jsx';

import Login from './pages/admin/Login.jsx';
import Residentes from './pages/admin/Residentes.jsx';
import Atividades from './pages/admin/Atividades.jsx';
import Mensagens from './pages/admin/Mensagens.jsx';

function App() {
  const location = useLocation();
  const areaAdmin = location.pathname.startsWith('/admin') && location.pathname !== '/admin/login';

  return (
    <div className="app">
      {areaAdmin ? <HeaderAdmin /> : <HeaderSite />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/contato" element={<Contato />} />

          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<RotaProtegida><Residentes /></RotaProtegida>} />
          <Route path="/admin/atividades" element={<RotaProtegida><Atividades /></RotaProtegida>} />
          <Route path="/admin/mensagens" element={<RotaProtegida><Mensagens /></RotaProtegida>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
