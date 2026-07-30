import { useState, useEffect } from 'react';
import api from '../../api.js';

function Mensagens() {
  const [mensagens, setMensagens] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const carregar = async () => {
    setCarregando(true);
    const res = await api.get('/contato');
    setMensagens(res.data);
    setCarregando(false);
  };

  useEffect(() => { carregar(); }, []);

  const marcarLida = async (id) => {
    await api.put(`/contato/${id}/lida`);
    carregar();
  };

  if (carregando) return <p>Carregando...</p>;

  return (
    <div className="admin-page">
      <h2>Mensagens de Contato</h2>
      {mensagens.length === 0 && <p>Nenhuma mensagem recebida ainda.</p>}
      <div className="lista-mensagens">
        {mensagens.map((m) => (
          <div className={`card-mensagem ${m.lida ? 'lida' : 'nao-lida'}`} key={m.id}>
            <div className="cabecalho-mensagem">
              <strong>{m.nome}</strong> — {m.telefone || m.email || 'sem contato informado'}
              {!m.lida && <button onClick={() => marcarLida(m.id)}>Marcar como lida</button>}
            </div>
            <p>{m.mensagem}</p>
            <small>{new Date(m.criado_em).toLocaleString('pt-BR')}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Mensagens;
