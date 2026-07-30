import { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5002/api/contato';

function Contato() {
  const [form, setForm] = useState({ nome: '', telefone: '', email: '', mensagem: '' });
  const [enviando, setEnviando] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nome || !form.mensagem) {
      setStatus({ erro: true, texto: 'Preencha ao menos nome e mensagem.' });
      return;
    }
    setEnviando(true);
    try {
      const resposta = await axios.post(API_URL, form);
      setStatus({ erro: false, texto: resposta.data.mensagem });
      setForm({ nome: '', telefone: '', email: '', mensagem: '' });
    } catch (err) {
      setStatus({ erro: true, texto: 'Não foi possível enviar. Verifique se o backend está rodando.' });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="pagina-texto">
      <h1>Entre em contato</h1>
      <p>Agende uma visita ou tire suas dúvidas. Retornamos o mais breve possível.</p>

      <form className="form-contato" onSubmit={handleSubmit}>
        <input name="nome" placeholder="Seu nome" value={form.nome} onChange={handleChange} />
        <input name="telefone" placeholder="Telefone" value={form.telefone} onChange={handleChange} />
        <input name="email" placeholder="E-mail (opcional)" value={form.email} onChange={handleChange} />
        <textarea name="mensagem" placeholder="Sua mensagem" value={form.mensagem} onChange={handleChange} />
        <button type="submit" disabled={enviando}>{enviando ? 'Enviando...' : 'Enviar mensagem'}</button>
      </form>

      {status && (
        <p className={status.erro ? 'status-erro' : 'status-sucesso'}>{status.texto}</p>
      )}
    </div>
  );
}

export default Contato;
