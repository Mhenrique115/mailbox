Roadmap por fases
Fase 1 — Base do sistema
Objetivo
Construir o sistema interno sem integração Google ainda.
Funcionalidades
Login administrativo
Dashboard inicial
CRUD de contatos
CRUD de equipes
Busca por código, nome, e-mail e equipe
Validação de dados
Soft delete de contatos
Campos do contato
id
codigo
nome
email
equipe
status
createdAt
updatedAt
Exemplo visual
Código: 231
Nome: João Silva
E-mail: joao@gmail.com
Equipe: Comercial

Nome sincronizado:
231 - João Silva
Status esperado da fase
Ao final dessa fase, o sistema já funciona como uma carteira de contatos interna.

Fase 2 — Importação CSV
Objetivo
Permitir cadastro em massa.
Formato do CSV
codigo,nome,email,equipe
231,João Silva,joao@gmail.com,Comercial
232,Maria Souza,maria@gmail.com,Financeiro
233,Carlos Lima,carlos@gmail.com,Comercial
Funcionalidades
Upload de CSV
Leitura separada por vírgula
Pré-validação antes de salvar
Mostrar contatos válidos
Mostrar contatos com erro
Importar apenas válidos
Gerar relatório de erros
Evitar duplicidade de código
Evitar duplicidade de e-mail
Criar equipe automaticamente se não existir
Regras importantes
codigo é obrigatório
nome é obrigatório
email é obrigatório
equipe é opcional
email precisa ser válido
codigo não pode repetir
email não pode repetir
Status esperado da fase
O usuário consegue importar uma planilha simples e alimentar rapidamente a carteira.

Fase 3 — Integração com Google
Objetivo
Conectar a conta Google do usuário/admin e permitir sincronização.
Funcionalidades
Login OAuth com Google
Salvar tokens de acesso com segurança
Tela de status da integração
Botão "Sincronizar contatos"
Botão "Sincronizar equipes"
Logs de sincronização
O que será sincronizado
Contato interno:
codigo: 231
nome: João Silva
email: joao@gmail.com
equipe: Comercial
Contato no Google Contacts:
nome exibido: 231 - João Silva
email: joao@gmail.com
label: Comercial
label: Everyone
Observação técnica importante
A Google People API recomenda que mutações para o mesmo usuário sejam feitas de forma sequencial para evitar latência aumentada ou falhas. Então, no backend, é melhor criar uma fila simples de sincronização, em vez de disparar tudo ao mesmo tempo.
Status esperado da fase
O usuário consegue mandar os contatos do sistema para o Google Contacts.

Fase 4 — Labels por equipe
Objetivo
Transformar equipes do sistema em labels/grupos no Google Contacts.
Labels criadas
Everyone
Comercial
Financeiro
Suporte
Diretoria
Administrativo
Regras
Todo contato ativo entra na label:
Everyone
Todo contato com equipe entra também na label da equipe:
Comercial
Financeiro
Suporte
Exemplo:
231 - João Silva
E-mail: joao@gmail.com
Labels:
- Everyone
- Comercial
A People API possui método específico para criar grupos de contato e outro para adicionar/remover membros desses grupos.
Status esperado da fase
As equipes do sistema passam a existir no Google Contacts como grupos/labels.

Fase 5 — Sincronização inteligente
Objetivo
Evitar criar contato duplicado no Google e manter tudo atualizado.
Funcionalidades
Identificar contato já sincronizado
Atualizar nome se código ou nome mudar
Atualizar e-mail se o e-mail mudar
Atualizar labels se a equipe mudar
Remover contato de label antiga
Adicionar contato na nova label
Desativar contato no sistema sem apagar imediatamente do Google
Campos técnicos necessários
No banco, salvar referências do Google:
googleResourceName
googleEtag
lastSyncedAt
syncStatus
syncError
Exemplo
Se o contato mudar de equipe:
Antes:
231 - João Silva
Equipe: Comercial

Depois:
231 - João Silva
Equipe: Financeiro
O sistema deve:
Remover da label Comercial
Adicionar na label Financeiro
Manter na label Everyone

Fase 6 — Tela de operação
Objetivo
Deixar o sistema fácil para usuário não técnico.
Telas principais
Login
Dashboard
Contatos
Equipes
Importar CSV
Integração Google
Logs de sincronização
Configurações
Dashboard
Cards:
Total de contatos
Contatos ativos
Equipes cadastradas
Contatos sincronizados
Contatos com erro
Última sincronização
Tela de contatos
Filtros:
Buscar por código
Buscar por nome
Buscar por e-mail
Filtrar por equipe
Filtrar por status
Ações:
Adicionar
Editar
Desativar
Excluir
Sincronizar contato

Fase 7 — Segurança e permissões
Objetivo
Preparar para uso real.
Funcionalidades
Login com JWT
Hash de senha
Validação com Zod
Proteção de rotas
Controle de usuário admin
Logs de ações
Rate limit
CORS configurado
Permissões iniciais
Admin:
gerencia tudo

Operador:
adiciona, edita e importa contatos

Visualizador:
apenas consulta

Fase 8 — Melhorias futuras
Depois do MVP validado, dá para evoluir para:
Histórico completo de alterações
Exportação CSV
Importação Excel .xlsx
Campos personalizados
Múltiplas carteiras
Múltiplas contas Google
Modo empresa/agência
Fila de sincronização com BullMQ
Notificações de erro
Backup de contatos
E, no futuro mais avançado:
Google Groups
Endereço real de distribuição
everyone@dominio.com
comercial@dominio.com
Roteador próprio de e-mails
Mas para agora, eu manteria somente:
Google Contacts + Labels

Stack do projeto
Frontend
Astro
TypeScript
Tailwind CSS
Fetch/Axios
Componentização simples
Backend
Node.js
Express
TypeScript
Prisma
Zod
JWT
Multer ou Busboy para upload CSV
Google APIs SDK
Banco
PostgreSQL
Deploy
Frontend: Hostinger, Vercel, Netlify ou Render
Backend: Render, Railway, VPS ou Hostinger Node
Banco: Supabase, Neon ou PostgreSQL próprio

Modelagem inicial
model Contact {
 id                 String   @id @default(uuid())
 code               String   @unique
 name               String
 displayName        String
 email              String   @unique
 active             Boolean  @default(true)

 teamId             String?
 team               Team?    @relation(fields: [teamId], references: [id])

 googleResourceName String?
 googleEtag         String?
 lastSyncedAt       DateTime?
 syncStatus         String?
 syncError          String?

 createdAt          DateTime @default(now())
 updatedAt          DateTime @updatedAt
}

model Team {
 id                  String    @id @default(uuid())
 name                String
 slug                String    @unique
 googleContactGroup  String?
 googleResourceName  String?

 contacts            Contact[]

 createdAt           DateTime  @default(now())
 updatedAt           DateTime  @updatedAt
}

model ImportBatch {
 id          String   @id @default(uuid())
 fileName    String
 totalRows    Int
 successRows  Int
 errorRows    Int
 createdAt    DateTime @default(now())
}

model SyncLog {
 id         String   @id @default(uuid())
 entityType String
 entityId   String?
 action     String
 status     String
 message    String?
 createdAt  DateTime @default(now())
}

Rotas principais da API
POST   /auth/login

GET    /contacts
POST   /contacts
GET    /contacts/:id
PUT    /contacts/:id
DELETE /contacts/:id

GET    /teams
POST   /teams
PUT    /teams/:id
DELETE /teams/:id

POST   /imports/contacts
GET    /imports/:id

GET    /google/auth
GET    /google/callback
GET    /google/status

POST   /sync/contacts
POST   /sync/contact/:id
POST   /sync/teams
POST   /sync/all

GET    /sync/logs

Ordem ideal de desenvolvimento
Eu faria nessa sequência:
1. Criar projeto backend Express + TS
2. Configurar Prisma + PostgreSQL
3. Criar models Contact, Team, ImportBatch e SyncLog
4. Criar CRUD de equipes
5. Criar CRUD de contatos
6. Implementar displayName automático: codigo + " - " + nome
7. Criar importação CSV
8. Criar frontend Astro
9. Criar tela de contatos
10. Criar tela de equipes
11. Criar tela de importação
12. Criar OAuth Google
13. Criar sincronização de contatos
14. Criar sincronização de labels
15. Criar logs de sincronização
16. Testar com uma conta Gmail real
17. Ajustar UX
18. Fazer deploy

Regra central do produto
Essa regra precisa ficar muito clara no sistema:
O nome real do contato é salvo separado.
O nome sincronizado no Google será sempre:
codigo + " - " + nome
Exemplo:
code: 231
name: João Silva
displayName: 231 - João Silva
email: joao@gmail.com
team: Comercial
No Google Contacts:
231 - João Silva
joao@gmail.com
Labels:
- Everyone
- Comercial

MVP final esperado
Ao final do MVP, o sistema deve entregar isso:
O usuário cadastra ou importa contatos.
O sistema organiza contatos por equipe.
O sistema gera nomes no padrão "231 - João Silva".
O sistema cria uma label Everyone.
O sistema cria uma label para cada equipe.
O sistema sincroniza tudo com Google Contacts.
No Gmail, o usuário consegue buscar pelo código ou nome.
No Gmail, o usuário consegue usar grupos/labels para selecionar equipes.


