CREATE DATABASE IF NOT EXISTS nosso_lar;
USE nosso_lar;

CREATE TABLE IF NOT EXISTS residentes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  idade INT NOT NULL,
  quarto VARCHAR(20),
  responsavel_nome VARCHAR(150),
  responsavel_telefone VARCHAR(20),
  data_entrada DATE,
  observacoes_saude TEXT,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS medicacoes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  residente_id INT NOT NULL,
  nome_medicamento VARCHAR(150) NOT NULL,
  dosagem VARCHAR(100),
  horario VARCHAR(50) NOT NULL,   -- ex: "08:00, 14:00, 20:00"
  observacoes VARCHAR(255),
  FOREIGN KEY (residente_id) REFERENCES residentes(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS atividades (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  descricao TEXT,
  dias_semana VARCHAR(100) NOT NULL,  -- ex: "Segunda, Quarta, Sexta"
  horario VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS mensagens_contato (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  telefone VARCHAR(20),
  email VARCHAR(150),
  mensagem TEXT NOT NULL,
  lida BOOLEAN DEFAULT FALSE,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Dados de exemplo
INSERT INTO residentes (nome, idade, quarto, responsavel_nome, responsavel_telefone, data_entrada, observacoes_saude) VALUES
('Maria das Dores', 82, '101', 'João Silva', '(11) 90000-0001', '2023-05-10', 'Hipertensão controlada'),
('José Aparecido', 78, '102', 'Ana Aparecida', '(11) 90000-0002', '2022-11-02', 'Diabetes tipo 2');

INSERT INTO medicacoes (residente_id, nome_medicamento, dosagem, horario, observacoes) VALUES
(1, 'Losartana', '50mg', '08:00, 20:00', 'Tomar com água'),
(2, 'Metformina', '850mg', '08:00, 14:00, 20:00', 'Tomar após as refeições');

INSERT INTO atividades (nome, descricao, dias_semana, horario) VALUES
('Fisioterapia em grupo', 'Sessão de alongamento e mobilidade', 'Segunda, Quarta, Sexta', '09:00'),
('Roda de música', 'Momento de música e socialização', 'Terça, Quinta', '16:00');
