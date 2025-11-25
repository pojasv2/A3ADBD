# Sistema de Gerenciamento de Filmes e Avaliações
## Comparação entre PostgreSQL e MongoDB

---

## 📋 Sobre o Projeto

Este projeto implementa um sistema de gerenciamento de filmes e avaliações utilizando dois paradigmas de banco de dados:
- **PostgreSQL** (Relacional)
- **MongoDB** (NoSQL)

O objetivo é comparar as abordagens, analisar vantagens/desvantagens e demonstrar a implementação prática de ambos os modelos.

---

## 🎯 Objetivos

1. Modelar os mesmos dados em banco relacional e NoSQL
2. Implementar inserção de dados em ambos os bancos
3. Realizar consultas equivalentes e comparar resultados
4. Analisar desempenho, flexibilidade, escalabilidade e usabilidade
5. Documentar escolhas e resultados

---

## 📝 Consultas Implementadas

Foram implementadas **15 consultas equivalentes** em ambos os bancos:

1. Top 10 filmes com maior média de avaliação
2. Filmes por gênero com contagem
3. Diretores com mais filmes
4. Usuários mais ativos (mais avaliações)
5. Filmes lançados entre 2000 e 2020 com média de avaliação
6. Listas com mais filmes
7. Filmes de ação com média superior a 8.0
8. Atores que participaram de mais filmes
9. Filmes com mais de 5 avaliações e média superior a 8.5
10. Distribuição de avaliações por nota
11. Filmes por década com média de avaliação
12. Filmes com todos os gêneros associados
13. Usuários e suas listas de filmes
14. Filmes mais recentes com avaliações
15. Comparação: filmes com e sem avaliações
16. Retorna a média de avaliações de todos os filmes

---

## 🔍 Modelagem

### PostgreSQL (Relacional)
- **Normalização:** Dados normalizados até 3NF
- **Integridade:** Chaves estrangeiras garantem consistência
- **Estrutura:** 7 tabelas principais + 3 tabelas de relacionamento
- **Vantagem:** Integridade referencial automática

### MongoDB (NoSQL)
- **Denormalização:** Diretor e atores embutidos nos documentos
- **Estrutura:** 7 coleções com documentos aninhados
- **Schema Validation:** Validação via JSON Schema
- **Vantagem:** Consultas de documentos únicos muito rápidas

---

## 📈 Análise Comparativa

### Desempenho
- **Consultas** O **MongoDB** foi em torno de **10x** mais veloz (Não há consultas muito complexas)
- **Inserções:** MongoDB ligeiramente mais rápido (sem constraints)

### Flexibilidade
- **PostgreSQL:** Schema rígido, alterações custosas
- **MongoDB:** Schema flexível, alterações fáceis

### Escalabilidade
- **PostgreSQL:** Excelente vertical, limitada horizontal
- **MongoDB:** Boa vertical, excelente horizontal (sharding nativo)

---


## 👤 Autores

#### Bruno Lussani Oliveira - 1292311886

#### Gabriel de Freitas Monguilhott - 1292312031

#### Gabriel Martins Schmelzer - 1292312038

#### Rafael Silveira de Vargas - 1292312390

#### Victor Pieluhowski Zuboski Bastos -1292317745