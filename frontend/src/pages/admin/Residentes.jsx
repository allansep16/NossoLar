import { useState, useEffect } from 'react';
import api from '../../api.js';

const vazio = { nome: '', idade: '', quarto: '', responsavel_nome: '', responsavel_telefone: '', data_entrada: '', observacoes_saude: '' };

function Residentes() {
  const [residentes, setResidentes] = useState([]);
  const [form, setForm] = useState(vazio);
  const [editando, setEditando] = useState(null);
  const [expandido, setExpandido] = useState(null);
  const [novaMed, setNovaMed] = useState({ nome_medicamento: '', dosagem: '', horario: '', observacoes: '' });
  const [carregando, setCarregando] = useState(true);

  const carregar = async () => {
    setCarregando(true);
    const res = await api.get('/residentes');
    setResidentes(res.data);
    setCarregando(false);
  };

  useEffect(() => { carregar(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nome || !form.idade) return alert('Nome e idade são obrigatórios.');
    if (editando) {
      await api.put(`/residentes/${editando}`, form);
    } else {
      await api.post('/residentes', form);
    }
    setForm(vazio);
    setEditando(null);
    carregar();
  };

  const editar = (r) => {
    setForm({ ...vazio, ...r, data_entrada: r.data_entrada ? r.data_entrada.slice(0, 10) : '' });
    setEditando(r.id);
  };

  const excluir = async (id) => {
    if (!confirm('Excluir este residente e todo o seu histórico de medicação?')) return;
    await api.delete(`/residentes/${id}`);
    carregar();
  };

  const adicionarMedicacao = async (residenteId) => {
    if (!novaMed.nome_medicamento || !novaMed.horario) return alert('Preencha o medicamento e o horário.');
    await api.post(`/residentes/${residenteId}/medicacoes`, novaMed);
    setNovaMed({ nome_medicamento: '', dosagem: '', horario: '', observacoes: '' });
    carregar();
  };

  const removerMedicacao = async (medId) => {
    await api.delete(`/residentes/medicacoes/${medId}`);
    carregar();
  };

  return (
    <div className="admin-page">
      <h2>Residentes</h2>

      <form className="form-admin" onSubmit={handleSubmit}>
        <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} />
        <input name="idade" type="number" placeholder="Idade" value={form.idade} onChange={handleChange} />
        <input name="quarto" placeholder="Quarto" value={form.quarto} onChange={handleChange} />
        <input name="responsavel_nome" placeholder="Nome do responsável" value={form.responsavel_nome} onChange={handleChange} />
        <input name="responsavel_telefone" placeholder="Telefone do responsável" value={form.responsavel_telefone} onChange={handleChange} />
        <input name="data_entrada" type="date" value={form.data_entrada} onChange={handleChange} />
        <textarea name="observacoes_saude" placeholder="Observações de saúde" value={form.observacoes_saude} onChange={handleChange} />
        <div className="form-botoes">
          <button type="submit">{editando ? 'Salvar alterações' : 'Adicionar residente'}</button>
          {editando && <button type="button" className="btn-cancelar" onClick={() => { setForm(vazio); setEditando(null); }}>Cancelar</button>}
        </div>
      </form>

      {carregando ? <p>Carregando...</p> : (
        <div className="lista-residentes">
          {residentes.map((r) => (
            <div className="card-residente" key={r.id}>
              <div className="cabecalho-residente" onClick={() => setExpandido(expandido === r.id ? null : r.id)}>
                <strong>{r.nome}</strong> — {r.idade} anos — Quarto {r.quarto || '-'}
                <span className="expandir">{expandido === r.id ? '▲' : '▼'}</span>
              </div>

              {expandido === r.id && (
                <div className="detalhes-residente">
                  <p><strong>Responsável:</strong> {r.responsavel_nome || '-'} ({r.responsavel_telefone || '-'})</p>
                  <p><strong>Saúde:</strong> {r.observacoes_saude || 'Sem observações'}</p>

                  <h4>Medicações</h4>
                  <ul>
                    {r.medicacoes.map((m) => (
                      <li key={m.id}>
                        {m.nome_medicamento} {m.dosagem} — {m.horario}
                        <button className="btn-remover" onClick={() => removerMedicacao(m.id)}>x</button>
                      </li>
                    ))}
                  </ul>

                  <div className="form-medicacao">
                    <input placeholder="Medicamento" value={novaMed.nome_medicamento} onChange={(e) => setNovaMed({ ...novaMed, nome_medicamento: e.target.value })} />
                    <input placeholder="Dosagem" value={novaMed.dosagem} onChange={(e) => setNovaMed({ ...novaMed, dosagem: e.target.value })} />
                    <input placeholder="Horário (ex: 08:00, 20:00)" value={novaMed.horario} onChange={(e) => setNovaMed({ ...novaMed, horario: e.target.value })} />
                    <button type="button" onClick={() => adicionarMedicacao(r.id)}>Adicionar</button>
                  </div>

                  <div className="acoes-residente">
                    <button onClick={() => editar(r)}>Editar dados</button>
                    <button className="btn-excluir" onClick={() => excluir(r.id)}>Excluir residente</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Residentes;
