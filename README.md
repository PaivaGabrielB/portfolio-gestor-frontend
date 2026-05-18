# Portfolio Gestor — Frontend

Aplicação web para gerenciamento de portfólio de projetos corporativos. Permite criar e acompanhar projetos, gerenciar equipes, controlar orçamentos e visualizar KPIs do portfólio em um dashboard analítico.

---

## Tecnologias

| Categoria | Tecnologia |
|---|---|
| Framework | React 18 + Vite 5 |
| Roteamento | React Router DOM 6 |
| UI | Ant Design 5 |
| Estado / Cache | TanStack React Query 5 |
| Formulários | React Hook Form 7 |
| HTTP | Axios 1.7 |
| Gráficos | Recharts 2 |
| Datas | Day.js (pt-BR) |

---

## Pré-requisitos

- Node.js 18+
- Backend rodando em http://localhost:8080 (veja a seção de API abaixo)

---

## Instalação e execução

bash
# Instalar dependências
npm install

# Servidor de desenvolvimento (http://localhost:5173)
npm run dev

# Build de produção
npm run build

# Visualizar build localmente
npm run preview


O Vite faz proxy de /api para http://localhost:8080 automaticamente em desenvolvimento.

---

## Estrutura do projeto


src/
├── api/              # Instância Axios e funções de endpoint
│   ├── client.js     # Configuração base + interceptors
│   ├── projects.js   # Endpoints de projetos
│   ├── members.js    # Endpoints de membros
│   └── reports.js    # Endpoints de relatórios
├── hooks/            # Hooks React Query (queries e mutations)
├── components/       # Componentes reutilizáveis
│   ├── Layout/       # Layout principal com sidebar
│   ├── ProjectTable/ # Tabela de projetos com paginação
│   ├── ProjectForm/  # Formulário de criação/edição
│   ├── MemberList/   # Gerenciamento de equipe
│   └── ui/           # StatusBadge, RiskBadge
├── pages/            # Páginas por rota
│   ├── Dashboard/    # KPIs e gráficos do portfólio
│   ├── Projects/     # Lista de projetos com filtros
│   ├── ProjectDetail/# Detalhes de um projeto
│   └── ProjectForm/  # Página de criação/edição
├── utils/
│   ├── constants.js  # Labels, cores e sequência de status
│   └── formatters.js # Formatação de datas, moeda e duração
├── App.jsx           # Providers (Query, Locale, Router)
├── routes.jsx        # Configuração de rotas
└── main.jsx          # Entry point


---

## Funcionalidades

### Projetos
- CRUD completo de projetos
- Campos: nome, gerente, orçamento, datas de início/fim/conclusão, descrição (até 2000 caracteres), nível de risco
- Tabela com filtros por nome, status, gerente e período — paginação configurável (10 / 20 / 50 itens)

### Fluxo de Status
Os projetos seguem uma sequência linear de estados com transições confirmadas:


EM_ANALISE → ANALISE_REALIZADA → ANALISE_APROVADA → INICIADO → PLANEJADO → EM_ANDAMENTO → ENCERRADO
                                                                                          ↘️ CANCELADO


Projetos ENCERRADO ou CANCELADO não aceitam novas operações.

### Gestão de Equipe
- Até 10 membros por projeto
- Papéis: gerente ou funcionário
- Adição e remoção com confirmação

### Nível de Risco
- BAIXO (verde) · MEDIO (laranja) · ALTO (vermelho)

### Dashboard
- Total de projetos por status
- Orçamento total do portfólio e distribuição por status
- Membros únicos alocados
- Duração média de projetos encerrados
- Gráfico de barras (projetos por status)
- Gráfico de pizza (distribuição de status)
- Gráfico de barras empilhadas (orçamento por status)

---

## API (Backend)

Base URL: /api → proxy para http://localhost:8080

### Projetos
| Método | Rota | Descrição |
|---|---|---|
| GET | /api/projetos | Listar projetos (paginado + filtros) |
| GET | /api/projetos/:id | Buscar projeto |
| POST | /api/projetos | Criar projeto |
| PUT | /api/projetos/:id | Atualizar projeto |
| DELETE | /api/projetos/:id | Excluir projeto |
| PATCH | /api/projetos/:id/status | Avançar status |
| GET | /api/projetos/:id/membros | Listar membros do projeto |
| POST | /api/projetos/:id/membros | Adicionar membro |
| DELETE | /api/projetos/:id/membros/:membroId | Remover membro |

### Membros
| Método | Rota | Descrição |
|---|---|---|
| GET | /api/membros | Listar membros |
| GET | /api/membros/:id | Buscar membro |
| POST | /api/membros | Criar membro |

### Relatórios
| Método | Rota | Descrição |
|---|---|---|
| GET | /api/relatorios/portfolio | Dados analíticos do portfólio |

Resposta de listagem paginada: { content: [...], number, size, totalElements }

---

## Convenções

- Idioma: Português (pt-BR)
- Datas: DD/MM/YYYY
- Moeda: Real brasileiro (R$)
- Sem autenticação implementada na versão atual