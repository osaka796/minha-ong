# Projeto Minha ONG

## Descrição

Projeto desenvolvido para apresentar uma aplicação web de uma ONG, com integração entre frontend e API.

## Tecnologias utilizadas

- Vite+
- JavaScript
- HTML
- CSS
- Node.js
- Express
- dotenv
- MySQL

## Requisitos

- Node.js
- npm
- MySQL

## Instalação

Na pasta principal, execute:

npm install

## Executar o site

Execute:

npm exec -- vp -C apps/website dev -- --host 127.0.0.1

Acesse: http://localhost:5173/

## Executar a API

Abra outro terminal na pasta principal e execute:

npm run api

A API será executada na porta 3000.

## Testar a API

Acesse: http://localhost:3000/api/health

Resposta esperada: status "ok" e data com a data e hora.

## Configuração

O arquivo `.env.example` apresenta o modelo de configuração.

O arquivo `.env` contém configurações locais e não deve ser publicado no GitHub.