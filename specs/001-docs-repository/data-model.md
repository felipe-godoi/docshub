# Data Model: Repositório Oficial de Documentações

## User

**Purpose**: Representa uma pessoa autenticada no sistema interno.

**Fields**
- `id` UUID
- `email` varchar(255), único
- `name` varchar(160)
- `password_hash` text
- `global_role` enum(`reader`, `collaborator`, `chief_editor`, `admin`)
- `status` enum(`active`, `inactive`)
- `created_at` timestamptz
- `updated_at` timestamptz

**Validation**
- `email` obrigatório e único
- `chief_editor` e `admin` podem revisar/publicar
- usuários inativos não autenticam nem executam ações

## Project

**Purpose**: Escopo organizacional para separar documentações por domínio, produto ou iniciativa.

**Fields**
- `id` UUID
- `slug` varchar(80), único
- `name` varchar(160)
- `description` text
- `status` enum(`active`, `archived`)
- `created_by` UUID FK -> `User.id`
- `created_at` timestamptz
- `updated_at` timestamptz

**Validation**
- `slug` único e estável
- projetos arquivados não recebem novas documentações

## ProjectMembership

**Purpose**: Define quais usuários podem atuar em cada projeto.

**Fields**
- `id` UUID
- `project_id` UUID FK -> `Project.id`
- `user_id` UUID FK -> `User.id`
- `project_role` enum(`reader`, `collaborator`, `manager`)
- `created_at` timestamptz

**Validation**
- combinação `project_id + user_id` única
- `collaborator` ou acima pode criar rascunhos/propostas no projeto

## Document

**Purpose**: Registro principal da documentação governada.

**Fields**
- `id` UUID
- `project_id` UUID FK -> `Project.id`
- `slug` varchar(120)
- `title` varchar(200)
- `summary` text
- `topic` varchar(120)
- `status` enum(`drafting`, `in_review`, `published`, `archived`)
- `current_official_version_id` UUID nullable FK -> `DocumentVersion.id`
- `is_ai_ready` boolean
- `archived_at` timestamptz nullable
- `created_by` UUID FK -> `User.id`
- `created_at` timestamptz
- `updated_at` timestamptz

**Validation**
- `slug` único dentro do projeto
- `is_ai_ready` só pode ser `true` quando existir versão oficial aprovada
- `archived_at` obrigatório quando `status = archived`

## DocumentVersion

**Purpose**: Snapshot versionado do conteúdo de um documento.

**Fields**
- `id` UUID
- `document_id` UUID FK -> `Document.id`
- `version_number` integer
- `source_kind` enum(`draft`, `change_request`, `official`)
- `editorial_state` enum(`draft`, `submitted`, `changes_requested`, `approved`, `rejected`, `published`, `archived`)
- `title` varchar(200)
- `summary` text
- `body_markdown` text
- `metadata` jsonb
- `created_by` UUID FK -> `User.id`
- `created_at` timestamptz

**Validation**
- `version_number` incremental por documento
- `body_markdown` obrigatório
- uma única versão pode estar `published` como oficial por documento

## ChangeRequest

**Purpose**: Submissão editorial de criação ou alteração aguardando decisão.

**Fields**
- `id` UUID
- `document_id` UUID FK -> `Document.id`
- `proposed_version_id` UUID FK -> `DocumentVersion.id`
- `base_official_version_id` UUID nullable FK -> `DocumentVersion.id`
- `status` enum(`draft`, `submitted`, `under_review`, `changes_requested`, `approved`, `rejected`, `withdrawn`)
- `submitter_id` UUID FK -> `User.id`
- `submitted_at` timestamptz nullable
- `updated_at` timestamptz

**Validation**
- apenas versões em `submitted` ou `under_review` podem ser revisadas
- `base_official_version_id` é obrigatório para edições de documentos já publicados

## EditorialReview

**Purpose**: Registro da decisão do editor-chefe sobre uma proposta.

**Fields**
- `id` UUID
- `change_request_id` UUID FK -> `ChangeRequest.id`
- `reviewer_id` UUID FK -> `User.id`
- `decision` enum(`approve`, `reject`, `request_changes`)
- `comment` text
- `reviewed_at` timestamptz

**Validation**
- `reviewer_id` deve ter papel global `chief_editor` ou `admin`
- cada decisão gera transição consistente da `ChangeRequest`

## AIContextPackage

**Purpose**: Agrupamento lógico para exportar documentos oficiais confiáveis para consumo futuro por IA.

**Fields**
- `id` UUID
- `project_id` UUID FK -> `Project.id`
- `name` varchar(160)
- `description` text
- `status` enum(`draft`, `ready`, `archived`)
- `filters` jsonb
- `created_by` UUID FK -> `User.id`
- `created_at` timestamptz
- `updated_at` timestamptz

**Validation**
- pacote `ready` só pode referenciar documentos `published` com `is_ai_ready = true`
- filtros devem preservar o projeto de origem

## Relationships

- `Project` 1:N `Document`
- `Project` 1:N `ProjectMembership`
- `User` 1:N `ProjectMembership`
- `Document` 1:N `DocumentVersion`
- `Document` 1:N `ChangeRequest`
- `ChangeRequest` 1:N `EditorialReview`
- `Project` 1:N `AIContextPackage`

## State Transitions

### Document

- `drafting -> in_review`: quando existe proposta submetida
- `in_review -> published`: quando a proposta é aprovada e a versão oficial é atualizada
- `published -> in_review`: quando uma nova proposta é submetida
- `published -> archived`: quando a documentação é arquivada

### ChangeRequest

- `draft -> submitted`: colaborador envia para revisão
- `submitted -> under_review`: editor-chefe inicia análise
- `under_review -> changes_requested`: editor pede ajustes
- `under_review -> approved`: editor aprova
- `under_review -> rejected`: editor rejeita
- `changes_requested -> submitted`: colaborador reapresenta
- `draft|submitted -> withdrawn`: colaborador retira proposta

### DocumentVersion

- `draft -> submitted`: vinculada a proposta enviada
- `submitted -> approved|rejected|changes_requested`: refletindo a decisão editorial
- `approved -> published`: após promoção para versão oficial
- `published -> archived`: quando substituída ou arquivada
