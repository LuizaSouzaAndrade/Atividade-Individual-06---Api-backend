# Minha Biblioteca — API (backend)

API REST do aplicativo **Minha Biblioteca**, onde o usuário cadastra os livros que quer ler, está lendo ou já leu.
Feita com **Node.js + Express + Mongoose (MongoDB)**.

> O aplicativo mobile (React Native + Expo) que consome esta API está em outro repositório: **minha-biblioteca-app**.

## Requisitos
- [Node.js](https://nodejs.org) 18 ou superior
- MongoDB: local ([Community Server](https://www.mongodb.com/try/download/community)) **ou** uma conta gratuita no [MongoDB Atlas](https://www.mongodb.com/atlas)

## Como rodar
```bash
# 1. Instalar as dependências
npm install

# 2. Criar o arquivo de configuração
cp .env.example .env        # no Windows (cmd): copy .env.example .env
# edite o .env e coloque a sua MONGO_URI

# 3. Iniciar o servidor
npm run dev                 # com reinício automático (nodemon)
# ou
npm start
```
Se tudo der certo, o terminal mostra `MongoDB conectado` e `API rodando na porta 3000`.
Teste no navegador: <http://localhost:3000> deve responder `{"api":"Minha Biblioteca","status":"ok"}`.

## Variáveis de ambiente (`.env`)
| Variável | Descrição | Padrão |
|---|---|---|
| `PORT` | Porta do servidor | `3000` |
| `MONGO_URI` | String de conexão do MongoDB | `mongodb://127.0.0.1:27017/biblioteca` |

## Modelo `Livro`
| Campo | Tipo | Regras |
|---|---|---|
| `titulo` | String | obrigatório, até 120 caracteres |
| `autor` | String | obrigatório, até 80 caracteres |
| `status` | String | `quero_ler` (padrão), `lendo` ou `lido` |
| `nota` | Number | de 0 a 5 (padrão 0) |
| `anotacoes` | String | até 500 caracteres |
| `createdAt` / `updatedAt` | Date | geradas automaticamente |

## Endpoints (CRUD)
| Método | Rota | Descrição | Resposta |
|---|---|---|---|
| `POST` | `/livros` | Cadastra um livro | `201` + livro criado |
| `GET` | `/livros` | Lista os livros (filtro opcional `?status=lido`) | `200` + lista |
| `GET` | `/livros/:id` | Busca um livro | `200` / `404` |
| `PUT` | `/livros/:id` | Edita um livro | `200` + livro atualizado |
| `DELETE` | `/livros/:id` | Exclui um livro | `204` |

Erros voltam no formato `{ "erro": "mensagem" }` (códigos `400`, `404` e `500`).

### Exemplos com curl
```bash
# Criar
curl -X POST http://localhost:3000/livros \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Dom Casmurro","autor":"Machado de Assis","status":"lendo","nota":4}'

# Listar
curl http://localhost:3000/livros

# Editar (troque ID pelo _id retornado)
curl -X PUT http://localhost:3000/livros/ID \
  -H "Content-Type: application/json" \
  -d '{"status":"lido","nota":5}'

# Excluir
curl -X DELETE http://localhost:3000/livros/ID
```

## Estrutura
```
server.js                      # inicia Express e conecta ao MongoDB
src/
  models/Livro.js              # schema do Mongoose
  controllers/livrosController.js
  routes/livros.js
  middlewares/erros.js         # tratamento de erros
```

## Usando com o app no celular
O servidor escuta em `0.0.0.0`, então o celular (na mesma rede Wi-Fi do computador) consegue acessá-lo pelo IP da máquina, por exemplo `http://192.168.0.10:3000`. Se não conectar, libere a porta 3000 no firewall.
