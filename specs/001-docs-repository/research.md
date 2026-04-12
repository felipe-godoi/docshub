# Research: Repositório Oficial de Documentações

## Frontend architecture

**Decision**: Usar `Vite` com template `vanilla-ts`, páginas em HTML sem framework de UI, módulos TypeScript por domínio e `TailwindCSS` para estilização utilitária.

**Rationale**: Atende diretamente ao requisito de usar o máximo possível de HTML vanilla e TypeScript, reduz bundle/runtime no cliente e evita dependências de abstração de UI desnecessárias. O layout pode ser composto com templates HTML, componentes pequenos em TS e manipulação do DOM por módulos.

**Alternatives considered**:
- React: rejeitado por aumentar dependências e abstração sem necessidade para o MVP.
- Lit/Preact: rejeitado pelo mesmo motivo; ainda adiciona runtime extra.

## Backend framework and HTTP adapter

**Decision**: Usar `NestJS` com `@nestjs/platform-fastify` e API REST.

**Rationale**: O usuário definiu explicitamente NestJS com Fastify. REST simplifica integração com frontend vanilla, revisão editorial e futura exportação de contexto para IA sem exigir GraphQL ou libs adicionais de cliente.

**Alternatives considered**:
- Express adapter: rejeitado porque o requisito explicitou Fastify.
- GraphQL: rejeitado por aumentar complexidade e dependências no MVP.

## Database access strategy

**Decision**: Usar PostgreSQL com `Prisma ORM` e `Prisma Client`, mantendo `backend/prisma/schema.prisma` e `backend/prisma/migrations/` como fonte de verdade única para o schema e as migrations.

**Rationale**: Prisma adiciona uma dependência relevante, mas simplifica o mapeamento do domínio, reduz código repetitivo de acesso a dados e melhora a segurança de tipos em um backend TypeScript. PostgreSQL continua cobrindo bem versionamento, `jsonb`, índices compostos e full-text search inicial por projeto e conteúdo.

**Alternatives considered**:
- SQL manual com `pg`: rejeitado porque você passou a exigir Prisma como ORM.
- TypeORM: rejeitado por mais magia de runtime e menor alinhamento com o requisito atualizado.

## Package management

**Decision**: Padronizar `pnpm` como gerenciador de pacotes para frontend, backend e automações locais.

**Rationale**: Atende ao requisito atualizado e melhora reprodutibilidade com lockfile único, instalações mais rápidas e menor uso de disco.

**Alternatives considered**:
- npm: rejeitado pelo requisito atualizado.
- yarn: rejeitado para evitar mais uma variação de toolchain.

## Content format and collaborative editing scope

**Decision**: Persistir o corpo da documentação como Markdown UTF-8 com edição baseada em textarea e preview opcional posterior.

**Rationale**: Markdown é suficiente para documentação corporativa, fácil de versionar, diffar e exportar para contexto de IA. Também evita dependências pesadas de rich text editor no primeiro ciclo.

**Alternatives considered**:
- Editor WYSIWYG rico: rejeitado por aumentar muito a complexidade e dependências.
- HTML bruto armazenado no banco: rejeitado por piorar segurança, diffs e manutenção.

## Editorial workflow model

**Decision**: Separar `Document`, `DocumentVersion`, `ChangeRequest` e `EditorialReview`; somente uma `DocumentVersion` aprovada pode ser marcada como oficial.

**Rationale**: O domínio exige rastreabilidade entre rascunho, proposta, revisão, aprovação/rejeição e publicação oficial. Separar as entidades mantém histórico consistente e facilita auditoria.

**Alternatives considered**:
- Um único registro mutável por documento: rejeitado por não preservar histórico confiável.
- Versionamento apenas por snapshots soltos: rejeitado por dificultar governança editorial.

## Authorization model

**Decision**: Implementar autenticação própria simples com sessão baseada em cookie HTTP-only e autorização por papel global + associação por projeto.

**Rationale**: O sistema é interno, precisa distinguir colaborador, editor-chefe e leitor, e a abordagem evita dependência imediata de provedor externo. O papel global resolve autoridade editorial central; o vínculo por projeto limita criação e edição por escopo.

**Alternatives considered**:
- SSO externo: adiado para fase futura porque não foi requisito explícito.
- Autorização apenas global: rejeitada porque não atende ao escopo por projeto.

## Search and IA context readiness

**Decision**: Usar busca textual inicial com PostgreSQL (`tsvector`) e expor um endpoint de exportação de pacote de contexto em JSON com documentos oficiais, metadados editoriais e projeto de origem.

**Rationale**: Evita dependência de motor externo de busca e entrega desde o MVP uma forma controlada de seleção de conteúdo confiável para uso futuro por IA.

**Alternatives considered**:
- Elasticsearch/OpenSearch: rejeitado por sobrecarga operacional.
- Gerar embeddings já no MVP: rejeitado porque o requisito fala em consumo futuro, não indexação semântica imediata.

## Containerization

**Decision**: Padronizar ambiente local com `docker compose` para PostgreSQL e serviços da aplicação, mantendo Dockerfiles separados para frontend e backend.

**Rationale**: Atende ao requisito de containerização e reduz divergência entre ambientes locais. Também facilita testes de integração e onboarding.

**Alternatives considered**:
- Apenas scripts locais sem Docker: rejeitado por conflitar com o requisito.
- Kubernetes no MVP: rejeitado por ser desproporcional ao escopo inicial.

## Source code language

**Decision**: Escrever todo código-fonte gerado em inglês, incluindo nomes de diretórios funcionais, classes, funções, variáveis, DTOs, tabelas lógicas e endpoints.

**Rationale**: Mantém consistência técnica com o ecossistema TypeScript/NestJS/Prisma e reduz atrito em integrações futuras, inclusive com ferramentas de IA e documentação técnica.

**Alternatives considered**:
- Código em português: rejeitado pelo requisito atualizado.
