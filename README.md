# Sistema de Gestão de Alunos

## Descrição

Aplicação web para gestão de alunos desenvolvida com:

- Laravel 13 (API REST)
- React
- MySQL
- Docker e Docker Compose

## Funcionalidades

### Operadores

> Funcionalidade utilizada apenas para autenticação e controlo de acesso ao sistema.

- Registar operadores;
- Listar operadores;
- Consultar operadores;
- Actualizar operadores;
- Eliminar operadores.

### Alunos

- Registar alunos;
- Listar alunos;
- Consultar alunos;
- Actualizar alunos;
- Eliminar alunos;
- Validar dados no backend.

---

# Arquitectura

O sistema é composto por 3 containers Docker.

## MySQL

Responsável pelo armazenamento dos dados.

- Container: `alunos_mysql`
- Porta: `3307`

## Laravel

Responsável pela API REST e regras de negócio.

- Container: `alunos_laravel`
- Porta: `8000`

## React

Responsável pela interface do utilizador.

- Container: `alunos_react`
- Porta: `5173`

---

# Requisitos

- Docker Desktop
- Docker Compose

---

# Instalação

## Clonar o repositório

```bash
git clone <LINK_DO_REPOSITORIO>
```

## Entrar na pasta do projecto

```bash
cd NOME_DO_PROJECTO
```

## Iniciar a aplicação

```bash
docker compose up -d
```

### Nota

Na primeira execução o processo poderá demorar alguns minutos, pois o Docker irá construir as imagens necessárias e instalar as dependências do frontend.

---

# Acessos

## Frontend

```text
http://localhost:5173
```

## Backend

```text
http://localhost:8000
```

## API

```text
http://localhost:8000/api/alunos
```

## Base de Dados

```text
Host: localhost
Porta: 3307
Base de Dados: alunos_db
Utilizador: alunos
Senha: alunos123
```

---

# Gestão dos Containers

Visualizar os containers em execução:

```bash
docker ps
```

Parar a aplicação:

```bash
docker compose down
```

Iniciar novamente:

```bash
docker compose up -d
```

Reconstruir as imagens:

```bash
docker compose up -d --build
```

---

# Estrutura dos Serviços

| Serviço | Container | Porta |
|----------|----------|----------|
| React | alunos_react | 5173 |
| Laravel | alunos_laravel | 8000 |
| MySQL | alunos_mysql | 3307 |

---

# Versões Utilizadas

- Laravel 13.44.1
- PHP 8.5
- MySQL 8.0
- React
- Docker Compose

## Nota sobre o MySQL

O enunciado refere a utilização do MySQL 8.5.

Durante o desenvolvimento foi utilizada a imagem oficial `mysql:8.0`, mantendo-se a mesma arquitectura e todas as funcionalidades requeridas pelo desafio.

A versão do PHP foi configurada para **PHP 8.5**, conforme solicitado no enunciado.

---

# Fluxo de Utilização

Ao iniciar o sistema, a primeira página apresentada será a página de **Operadores**.

Antes de utilizar o sistema, deverá ser criado um operador.

Após o registo do operador será possível efectuar login utilizando:

- Endereço de email e senha; ou
- Conta Google.

No caso do login com Google, o endereço de email utilizado deverá existir previamente registado na tabela de operadores.

Após a autenticação, o operador poderá aceder às funcionalidades de gestão de alunos, incluindo:

- Registo de alunos;
- Consulta de alunos;
- Actualização de alunos;
- Eliminação de alunos.

---
