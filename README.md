# Taswork

Aplicação fullstack de gerenciamento de tarefas com foco em produtividade.

## Funcionalidades

- Criar, editar e excluir tarefas
- Marcar tarefas como concluídas
- Filtrar por: Todas, Pendentes e Concluídas
- Prioridade por tarefa: Baixa, Média e Alta
- Animações e microinterações
- Persistência real em banco de dados SQLite

## Tecnologias

**Frontend**
- HTML5, CSS3, JavaScript
- React + Vite

**Backend**
- Node.js
- Express
- SQLite (better-sqlite3)

## Como rodar localmente

### Pré-requisitos

- [Node.js](https://nodejs.org) instalado

### Instalação

```bash
# Clone o repositório
git clone https://github.com/Lucc131/taswork.git
cd taswork

# Instale as dependências do servidor
npm install

# Instale as dependências do cliente
cd client
npm install
cd ..
```

### Rodando em produção

```bash
# Gera o build do React
npm run build

# Inicia o servidor
npm start
```

Acesse: [http://localhost:3000](http://localhost:3000)

### Rodando em desenvolvimento

Abra dois terminais:

```bash
# Terminal 1 — servidor
npm run dev:server

# Terminal 2 — cliente (hot reload)
npm run dev:client
```

Acesse: [http://localhost:5173](http://localhost:5173)

## Estrutura do projeto

```
taswork/
├── server.js              # Servidor Express + API REST
├── server/
│   └── database.js        # Conexão e schema SQLite
├── client/                # App React (Vite)
│   └── src/
│       ├── hooks/
│       │   └── useTasks.js
│       ├── components/
│       │   ├── TaskInput.jsx
│       │   ├── TaskList.jsx
│       │   ├── TaskItem.jsx
│       │   ├── Filters.jsx
│       │   └── EditModal.jsx
│       ├── App.jsx
│       └── index.css
├── css/style.css
├── js/app.js
└── index.html
```

## API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/tasks` | Lista todas as tarefas |
| POST | `/api/tasks` | Cria uma nova tarefa |
| PUT | `/api/tasks/:id` | Atualiza uma tarefa |
| DELETE | `/api/tasks/:id` | Remove uma tarefa |

## Autor

Desenvolvido por [Lucc131](https://github.com/Lucc131)
