Você é um desenvolvedor sênior fullstack. Crie um sistema web chamado **Carteira de Emails**.

O objetivo do sistema é gerenciar uma carteira de contatos para uso com Gmail/Google Contacts.

Stack obrigatória:

* Backend: Node.js, Express, TypeScript
* Frontend: Astro, TypeScript, Tailwind CSS
* Database inicial: arquivos JSON locais
* Validação: Zod
* Arquitetura: POO, separação em camadas, código limpo

Não use banco de dados relacional inicialmente.
Não use Prisma inicialmente.
Use arquivos `.json` como database local.

---

# Ideia do sistema

O sistema deve permitir cadastrar contatos com:

* código
* nome
* e-mail
* equipe
* status ativo/inativo

O nome sincronizado/exibido deve seguir obrigatoriamente este padrão:

```txt
231 - João Silva
```

Ou seja:

```ts
displayName = `${code} - ${name}`
```

Exemplo:

```json
{
  "id": "uuid",
  "code": "231",
  "name": "João Silva",
  "displayName": "231 - João Silva",
  "email": "joao@gmail.com",
  "teamId": "uuid-equipe-comercial",
  "active": true
}
```

---

# Funcionalidades do MVP

Crie o sistema com as seguintes funcionalidades:

## Contatos

* Listar contatos
* Buscar contatos por código, nome, e-mail ou equipe
* Criar contato
* Editar contato
* Desativar contato
* Excluir contato
* Gerar automaticamente o campo `displayName`
* Impedir código duplicado
* Impedir e-mail duplicado
* Validar e-mail
* Permitir status ativo/inativo

## Equipes

* Listar equipes
* Criar equipe
* Editar equipe
* Excluir equipe
* Cada equipe deve ter:

  * id
  * name
  * slug
  * active

Exemplo:

```json
{
  "id": "uuid",
  "name": "Comercial",
  "slug": "comercial",
  "active": true
}
```

## Importação CSV

Criar funcionalidade para importar contatos via arquivo CSV separado por vírgula.

Formato esperado:

```csv
codigo,nome,email,equipe
231,João Silva,joao@gmail.com,Comercial
232,Maria Souza,maria@gmail.com,Financeiro
233,Carlos Lima,carlos@gmail.com,Comercial
```

Regras da importação:

* Validar todos os campos obrigatórios
* Criar equipe automaticamente se ela não existir
* Gerar `displayName` automaticamente
* Não importar contatos com código duplicado
* Não importar contatos com e-mail duplicado
* Mostrar relatório de importação:

  * total de linhas
  * contatos importados
  * contatos com erro
  * motivo do erro por linha

---

# Google Contacts

Inicialmente, crie uma estrutura preparada para integração com Google Contacts, mas pode deixar a integração real como camada isolada.

O sistema deve estar preparado para futuramente sincronizar:

* contatos
* labels do Google Contacts
* label geral `Everyone`
* uma label por equipe

Exemplo:

Contato:

```txt
231 - João Silva
joao@gmail.com
```

Labels:

```txt
Everyone
Comercial
```

Crie uma interface/classe para essa integração, mesmo que inicialmente use apenas mock.

Exemplo:

```ts
interface GoogleContactsProvider {
  syncContact(contact: Contact): Promise<void>;
  syncTeamLabel(team: Team): Promise<void>;
  addContactToLabel(contact: Contact, labelName: string): Promise<void>;
}
```

Crie uma implementação inicial chamada:

```ts
MockGoogleContactsProvider
```

Ela deve apenas simular a sincronização e registrar logs no console ou em arquivo JSON.

---

# Database JSON

Use a pasta:

```txt
backend/src/database
```

Arquivos:

```txt
contacts.json
teams.json
sync-logs.json
import-logs.json
```

Crie uma camada de persistência usando classes.

Exemplo:

```txt
JsonDatabase
ContactRepository
TeamRepository
SyncLogRepository
ImportLogRepository
```

A classe `JsonDatabase` deve ser responsável por:

* ler arquivos JSON
* salvar arquivos JSON
* criar o arquivo caso não exista
* evitar quebrar caso o arquivo esteja vazio
* trabalhar com `fs/promises`

Use escrita segura para evitar corromper arquivos, por exemplo:

* escrever em arquivo temporário
* depois substituir o arquivo final

---

# Práticas de POO

Adote programação orientada a objetos.

Use classes para:

* entidades
* repositories
* services
* controllers
* providers
* validators quando fizer sentido

Estrutura sugerida do backend:

```txt
backend/
  src/
    app.ts
    server.ts

    database/
      JsonDatabase.ts
      contacts.json
      teams.json
      sync-logs.json
      import-logs.json

    modules/
      contacts/
        entities/
          Contact.ts
        repositories/
          ContactRepository.ts
        services/
          CreateContactService.ts
          UpdateContactService.ts
          DeleteContactService.ts
          ListContactsService.ts
          ImportContactsCsvService.ts
        controllers/
          ContactController.ts
        schemas/
          contactSchemas.ts
        routes/
          contactRoutes.ts

      teams/
        entities/
          Team.ts
        repositories/
          TeamRepository.ts
        services/
          CreateTeamService.ts
          UpdateTeamService.ts
          DeleteTeamService.ts
          ListTeamsService.ts
        controllers/
          TeamController.ts
        schemas/
          teamSchemas.ts
        routes/
          teamRoutes.ts

      google/
        providers/
          GoogleContactsProvider.ts
          MockGoogleContactsProvider.ts
        services/
          SyncContactService.ts
          SyncAllContactsService.ts
          SyncTeamLabelsService.ts

      imports/
        entities/
          ImportLog.ts
        repositories/
          ImportLogRepository.ts

      sync/
        entities/
          SyncLog.ts
        repositories/
          SyncLogRepository.ts

    shared/
      errors/
        AppError.ts
      middlewares/
        errorHandler.ts
      utils/
        generateId.ts
        slugify.ts
        csvParser.ts
```

---

# Entidades

## Contact

Crie uma classe `Contact`.

Campos:

```ts
id: string;
code: string;
name: string;
displayName: string;
email: string;
teamId?: string;
active: boolean;
googleResourceName?: string;
lastSyncedAt?: string;
createdAt: string;
updatedAt: string;
```

A classe deve garantir que `displayName` sempre seja:

```ts
`${code} - ${name}`
```

## Team

Crie uma classe `Team`.

Campos:

```ts
id: string;
name: string;
slug: string;
active: boolean;
googleLabelName?: string;
createdAt: string;
updatedAt: string;
```

O `slug` deve ser gerado automaticamente a partir do nome.

---

# Rotas da API

Crie as seguintes rotas:

## Contatos

```txt
GET    /api/contacts
GET    /api/contacts/:id
POST   /api/contacts
PUT    /api/contacts/:id
DELETE /api/contacts/:id
PATCH  /api/contacts/:id/deactivate
```

Filtros em `GET /api/contacts`:

```txt
?q=
?teamId=
?active=
```

## Equipes

```txt
GET    /api/teams
GET    /api/teams/:id
POST   /api/teams
PUT    /api/teams/:id
DELETE /api/teams/:id
```

## Importação

```txt
POST /api/imports/contacts-csv
GET  /api/imports/logs
```

## Sincronização mockada

```txt
POST /api/sync/contact/:id
POST /api/sync/contacts
POST /api/sync/teams
POST /api/sync/all
GET  /api/sync/logs
```

---

# Frontend

Crie o frontend com Astro, TypeScript e Tailwind CSS.

Telas obrigatórias:

## Dashboard

Cards:

* total de contatos
* contatos ativos
* contatos inativos
* total de equipes
* última sincronização mockada

## Contatos

Tabela com:

* código
* nome exibido
* e-mail
* equipe
* status
* ações

Ações:

* adicionar
* editar
* desativar
* excluir
* sincronizar contato

Filtros:

* busca por código, nome ou e-mail
* equipe
* status

## Equipes

Tabela com:

* nome
* slug
* status
* quantidade de contatos
* ações

## Importação CSV

Tela com:

* upload de arquivo CSV
* exemplo de formato aceito
* botão importar
* relatório de importação
* lista de erros por linha

## Sincronização

Tela com:

* botão sincronizar todos os contatos
* botão sincronizar labels/equipes
* botão sincronizar tudo
* logs de sincronização

---

# Design

Use um layout limpo e profissional.

Visual sugerido:

* sidebar lateral
* header superior
* cards no dashboard
* tabelas responsivas
* botões claros
* feedback de erro e sucesso
* modal ou página para cadastro/edição

Use Tailwind CSS.

---

# Regras importantes

* Não usar banco de dados ainda
* Não usar Prisma
* Não misturar regra de negócio no controller
* Controller deve apenas receber request, chamar service e retornar response
* Service deve conter regra de negócio
* Repository deve lidar com leitura/escrita no JSON
* Entity deve representar o modelo de domínio
* Usar Zod para validação de entrada
* Usar tratamento centralizado de erros
* Usar TypeScript com tipagem forte
* Criar código organizado e fácil de migrar futuramente para banco real

---

# Objetivo final do MVP

Ao final, o sistema deve permitir:

1. Cadastrar contatos manualmente
2. Criar equipes
3. Importar contatos por CSV
4. Gerar nome no padrão `231 - João Silva`
5. Organizar contatos por equipe
6. Simular sincronização com Google Contacts
7. Criar logicamente a label `Everyone`
8. Criar logicamente uma label por equipe
9. Ter estrutura pronta para integração real com Google People API no futuro

---

# Observação final

Priorize código funcional, organizado e didático.

Crie primeiro a base completa do backend e depois o frontend.

Ao finalizar, explique:

* como rodar o backend
* como rodar o frontend
* onde ficam os arquivos JSON
* como importar CSV
* como testar as rotas principais
* como a arquitetura foi organizada
