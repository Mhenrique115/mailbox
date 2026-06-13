# Carteira de Emails

Sistema web para gerenciar contatos, equipes, importação CSV e sincronização com Google Contatos.

## Stack

- Backend: Node.js, Express, TypeScript, Zod e arquivos JSON locais
- Frontend: Astro, TypeScript e Tailwind CSS
- Integração Google: OAuth + Google People API

## Como rodar

Backend:

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Frontend:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev -- --port 4321
```

URLs padrão:

- API: `http://localhost:3333/api`
- Frontend: `http://localhost:4321`

## Variáveis de ambiente

Backend:

```env
PORT=3333
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=http://localhost:3333/api/google/oauth/callback
```

Frontend:

```env
PUBLIC_API_URL=http://localhost:3333/api
```

## Banco local

Os arquivos JSON de runtime ficam em `backend/src/database`.

Eles são ignorados pelo Git para não versionar contatos, logs ou tokens reais. A aplicação cria os arquivos automaticamente quando necessário.

## CSV

Formato esperado:

```csv
codigo,nome,email,equipe
231,Joao Silva,joao@gmail.com,Comercial
232,Maria Souza,maria@gmail.com,Financeiro
```

Na importação, se qualquer linha tiver erro, a lista antiga é mantida.
