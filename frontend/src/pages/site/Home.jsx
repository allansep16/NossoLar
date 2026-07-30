import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Cuidado, carinho e acolhimento para quem você ama</h1>
        <p>
          O Nosso Lar é uma casa de repouso dedicada a oferecer conforto, segurança e
          qualidade de vida aos nossos residentes, com uma equipe atenciosa e estrutura
          preparada para cada fase da terceira idade.
        </p>
        <Link to="/contato" className="botao-cta">Agende uma visita</Link>
      </section>

      <section className="diferenciais">
        <div className="card-diferencial">
          <h3>👩‍⚕️ Cuidado 24h</h3>
          <p>Equipe de enfermagem e cuidadores presentes em todos os turnos.</p>
        </div>
        <div className="card-diferencial">
          <h3>💊 Controle de medicação</h3>
          <p>Acompanhamento rigoroso de horários e dosagens de cada residente.</p>
        </div>
        <div className="card-diferencial">
          <h3>🎨 Atividades e convívio</h3>
          <p>Rotina de atividades físicas, culturais e de socialização.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
