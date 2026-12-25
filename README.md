# Nosso Lar — Site + Sistema de Gestão para Casa de Repouso

![Tela do projeto](screenshot.png)

Projeto de extensão universitária desenvolvido para apoiar uma casa de repouso sem
recursos para ter presença digital própria.

**Site público:** apresentação institucional, serviços oferecidos e formulário de contato.
**Painel administrativo (com login):** cadastro de residentes, controle de medicação por
horário, gestão de atividades/rotina e visualização das mensagens recebidas pelo site.

**Stack:** React + Vite + React Router (frontend) | Node.js + Express + MySQL + JWT +
bcrypt para autenticação (backend).

---

## Pré-requisitos
- Node.js 18+ (`node -v` no cmd)
- MySQL rodando

## Passo 1 — Banco de dados
Execute `backend/database.sql` inteiro no MySQL Workbench.

## Passo 2 — Backend
1. cmd dentro de `backend`
2. Copie `.env.example` para `.env` e ajuste `DB_USER`/`DB_PASSWORD`
3. `npm install`
4. `npm start`
5. Deve aparecer: `✅ Conectado ao MySQL` e `🏡 Servidor rodando em http://localhost:5002`

## Passo 3 — Frontend
1. cmd dentro de `frontend`
2. `npm install`
3. `npm run dev`
4. Acesse o link (geralmente http://localhost:3000)

## Login do painel admin
Acesse pelo link "Acesso restrito" no rodapé do menu, ou vá direto em `/admin/login`,
usando as credenciais configuradas no seu ambiente local.

**Importante:** não publique credenciais no repositório. Antes de publicar online,
defina uma senha forte gerando um novo hash bcrypt e atualizando
`ADMIN_PASSWORD_HASH` no `.env`.

## Rotas do site
- `/` — início
- `/sobre` — sobre a instituição
- `/servicos` — serviços oferecidos
- `/contato` — formulário de contato

## Rotas do painel (protegidas por login)
- `/admin` — residentes, dados de saúde e medicações
- `/admin/atividades` — rotina de atividades
- `/admin/mensagens` — mensagens recebidas pelo site

## Erros comuns
Mesma tabela do Sistema de Estoque: confira Node instalado, `npm install` antes de
rodar, e MySQL ativo com credenciais certas no `.env`. Se aparecer "Token inválido" no
painel, faça login novamente.
