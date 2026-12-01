# 🏥 Sistema de Gestão de Saúde

Sistema web para gestão de unidades de saúde: cadastro de pacientes e profissionais, agenda, atendimentos, prontuário (evolução médica), fila de espera, atestados em PDF e painéis de indicadores — com login e permissões por papel de usuário.

![Dashboard](docs/screenshots/dashboard.jpg)

## ✨ Funcionalidades

- **Autenticação JWT** com senhas criptografadas (bcrypt) e **controle de acesso por papel**: Administrador, Profissional e Recepcionista.
- **Pacientes e profissionais**: cadastro completo com validação de CPF e e-mail, máscara de CPF/telefone e ficha completa do paciente.
- **Agendamentos**: agenda agrupada por dia, filtros por data, CPF e nome, status (Confirmado, Pendente, Cancelado).
- **Atendimentos e evolução médica**: registro clínico vinculado ao atendimento.
- **Fila de espera** com prioridade (Normal/Urgente) e canal de notificação.
- **Documentos**: emissão e impressão de atestados, evoluções e instruções pós-atendimento (PDF).
- **Unidades de saúde** com vínculo de profissionais, **materiais de treinamento** e **logs de acesso**.
- **Dashboard e relatórios**: atendimentos da semana, taxa de não comparecimento, atendimentos por profissional, exportação em PDF.

| Agendamentos | Relatórios |
|---|---|
| ![Agendamentos](docs/screenshots/agendamentos.jpg) | ![Relatórios](docs/screenshots/relatorios.jpg) |

## 🛠️ Tecnologias

| Camada | Stack |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui (Radix), Recharts, jsPDF |
| Backend | Node.js, Express 5, JWT, bcrypt |
| Banco de dados | MySQL / MariaDB (produção: TiDB Cloud) — 17 tabelas relacionais |

## 📂 Estrutura

```
├── backend/
│   ├── server.js          # API REST (57 rotas) com autenticação e permissões
│   ├── hash-senha.js      # utilitário para gerar hash bcrypt de uma senha
│   └── .env.example
├── database/
│   ├── script_inicial.sql # criação das tabelas
│   └── seed_demo.sql      # dados de demonstração (opcional)
├── src/
│   ├── components/        # telas (Pacientes, Agendamentos, Relatórios...)
│   └── components/ui/     # componentes de interface (shadcn/ui)
└── docs/screenshots/
```

## 🚀 Como rodar localmente

**Pré-requisitos:** Node.js 18+ e MySQL/MariaDB (por exemplo, o do XAMPP).

1. **Banco de dados** — crie o banco e rode os scripts:
   ```bash
   mysql -u root -e "CREATE DATABASE sistema_saude CHARACTER SET utf8mb4"
   mysql -u root sistema_saude < database/script_inicial.sql
   mysql -u root sistema_saude < database/seed_demo.sql   # opcional: dados de exemplo
   ```
2. **Backend** (porta 4000):
   ```bash
   cd backend
   cp .env.example .env        # ajuste usuário/senha do banco se necessário
   npm install
   npm start
   ```
3. **Frontend** (porta 3000), em outro terminal na raiz do projeto:
   ```bash
   npm install
   npm run dev
   ```
4. Acesse `http://localhost:3000`.

### 👤 Usuários de demonstração

Criados pelo `seed_demo.sql` — senha de todos: `senha123`

| Usuário | Papel |
|---|---|
| `demo.admin` | Administrador |
| `demo.medico` | Profissional |
| `demo.recepcao` | Recepcionista |

> 🔒 **Modo demonstração:** as contas de demo podem navegar e cadastrar, mas não conseguem excluir registros nem alterar usuários/senhas — assim a demo pública não pode ser apagada.

> Para ter um administrador real (sem bloqueios), gere o hash da senha com `npm run hash -- <senha>` na pasta `backend` e insira o usuário na tabela `usuario` com um nome que não comece com `demo.`.

## ☁️ Deploy

- **Frontend:** Vercel/Netlify — `npm run build` gera a pasta `build/`. Defina `VITE_API_URL` com a URL da API (ex.: `https://sua-api.onrender.com/api`).
- **Backend:** Render/Railway — comando `npm start` na pasta `backend/`, com as variáveis do `backend/.env.example` (`DB_SSL=true` para bancos na nuvem).
- **Banco:** TiDB Cloud ou qualquer MySQL 8 — rode `database/script_inicial.sql`.

## 👥 Equipe

Projeto acadêmico desenvolvido em equipe por [KerllonVt](https://github.com/KerllonVt), Ana e Jeniffer.
