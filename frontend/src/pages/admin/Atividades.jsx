import { useState, useEffect } from 'react';
import api from '../../api.js';

const vazio = { nome: '', descricao: '', dias_semana: '', horario: '' };

function Atividades() {
  const [atividades, setAtividades] = useState([]);
  const [form, setForm] = useState(vazio);
  const [carregando, setCarregando] = useState(true);

  const carregar = async () => {
    setCarregando(true);
    const res = await api.get('/atividades');
    setAtividades(res.data);
    setCarregando(false);
  };

  useEffect(() => { carregar(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nome || !form.dias_semana || !form.horario) return alert('Preencha nome, dias e horário.');
    await api.post('/atividades', form);
    setForm(vazio);
    carregar();
  };

  const excluir = async (id) => {
    if (!confirm('Excluir esta atividade?')) return;
    await api.delete(`/atividades/${id}`);
    carregar();
  };

  return (
    <div className="admin-page">
      <h2>Atividades e Rotina</h2>

      <form className="form-admin" onSubmit={handleSubmit}>
        <input name="nome" placeholder="Nome da atividade" value={form.nome} onChange={handleChange} />
        <input name="dias_semana" placeholder="Dias (ex: Segunda, Quarta, Sexta)" value={form.dias_semana} onChange={handleChange} />
        <input name="horario" placeholder="Horário (ex: 09:00)" value={form.horario} onChange={handleChange} />
        <textarea name="descricao" placeholder="Descrição" value={form.descricao} onChange={handleChange} />
        <button type="submit">Adicionar atividade</button>
      </form>

      {carregando ? <p>Carregando...</p> : (
        <div className="lista-atividades">
          {atividades.map((a) => (
            <div className="card-atividade" key={a.id}>
              <div>
                <strong>{a.nome}</strong> — {a.dias_semana} às {a.horario}
                <p>{a.descricao}</p>
              </div>
              <button className="btn-excluir" onClick={() => excluir(a.id)}>Excluir</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Atividades;
