const servicos = [
  { titulo: 'Hospedagem integral', desc: 'Quartos individuais e compartilhados, com estrutura adaptada para idosos.' },
  { titulo: 'Cuidados de enfermagem', desc: 'Monitoramento de saúde, controle de medicação e primeiros socorros.' },
  { titulo: 'Alimentação balanceada', desc: 'Cardápio elaborado por nutricionista, com atenção a restrições alimentares.' },
  { titulo: 'Fisioterapia', desc: 'Sessões individuais e em grupo para manutenção da mobilidade.' },
  { titulo: 'Atividades recreativas', desc: 'Música, artesanato, jogos e momentos de socialização.' },
  { titulo: 'Suporte à família', desc: 'Comunicação constante sobre o bem-estar do residente.' }
];

function Servicos() {
  return (
    <div className="pagina-texto">
      <h1>Nossos Serviços</h1>
      <div className="grid-servicos">
        {servicos.map((s) => (
          <div className="card-servico" key={s.titulo}>
            <h3>{s.titulo}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Servicos;
