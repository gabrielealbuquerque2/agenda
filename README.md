# Agenda de Contatos — React + Node + MySQL

## Rodar
1. Workbench: abrir e executar `backend/schema.sql`
2. `cd backend` -> abrir `index.js` e conferir a senha do MySQL -> `npm install` -> `node index.js` (porta 8000)
3. `cd frontend` -> `npm install` -> `npm run dev` -> http://localhost:5173

## Rotas da API
- GET    /buscar            lista contatos com telefones
- GET    /verificar/:nome   contatos com o mesmo nome
- POST   /post              cria contato {nome, sobrenome, telefone}
- POST   /telefone/:id      adiciona telefone a contato existente
- DELETE /delete/:id        exclui contato
