# lista-compras-node-api

Este é um repositório para desenvolvimento de uma API de gerenciamento de listas e histórico de compras que tem como propósito apoiar usuários na organização de compras de produtos de uso pessoal e cotidiano, bem como no acompanhamento sistemático da variação de preços e promoções praticadas por diferentes estabelecimentos comerciais.   

API REST em Node.js/TypeScript para gerenciamento de uma lista de compras, com stack Express, validações e documentação OpenAPI.

## Tecnologias
- Node.js + TypeScript (tsconfig-paths + sucrase para transpilar em tempo de execução)
- Express 5 com middlewares de segurança/performance (helmet, compression, cors)
- Swagger UI servindo a especificação em `src/main/presentation/http/rest/api.v1.yaml`
- Winston + Morgan para observabilidade
- Vitest para testes unitários/integrados

## Pré-requisitos
- Node.js 20+ e npm instalados
- Variáveis de ambiente configuradas via `.env`

## Configuração e execução
1. Instale as dependências: `npm install`.
2. Crie um arquivo `.env`ou uso ojá existente na raiz do projeto com pelo menos:
   ```env
   API_NAME=lista-compras-node-api
   HOST_NAME=localhost
   PORT=3000
   ```
3. Suba a API em modo desenvolvimento: `npm run dev:server` (nodemon observa `src/main/index.ts`).

## Documentação
- Swagger UI disponível em `http://<HOST_NAME>:<PORT>/documentacao` usando a especificação OpenAPI v3.

## Testes
- Modo watch: `npm test`
- Execução única: `npm run test:run`
- UI interativa: `npm run test:ui`
- Saída detalhada: `npm run test:verbose`

## Estrutura de pastas
- `src/main/index.ts`: bootstrap do servidor, carga das variáveis de ambiente e inicialização do HTTP server.
- `src/main/presentation/http/app.express.ts`: configuração do Express, middlewares e rotas `/api/v1`.
- `src/main/presentation/http/customizers/swagger-documentation.customizer.ts`: publicação do Swagger UI.
- `src/main/presentation/http/rest/api.v1.yaml`: contrato OpenAPI da API.
- `src/shared`: contratos, entidades base, exceções e helpers (logger Winston, controllers HTTP genéricos).

## Scripts npm
- `dev:server`
- `test` | `test:run` | `test:ui` | `test:verbose`

## Convenções
- Código em TypeScript com aliases resolvidos pelo `tsconfig-paths` e execução em tempo real via `sucrase`.
- Middleware dedicado para logging de requisições e para tratamento unificado de erros HTTP.
